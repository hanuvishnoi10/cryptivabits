import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const { Pool } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

let pool = null;
let mode = 'local-file'; // 'postgres' | 'local-file'

const ensureStore = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(
      STORE_PATH,
      JSON.stringify({ users: [], orders: [], tickets: [] }, null, 2),
      'utf8',
    );
  }
};

const readStore = () => {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      tickets: Array.isArray(parsed.tickets) ? parsed.tickets : [],
    };
  } catch {
    return { users: [], orders: [], tickets: [] };
  }
};

const writeStore = (data) => {
  ensureStore();
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
};

export const initStorage = async () => {
  const dbUrl = (process.env.DATABASE_URL || '').trim();
  if (!dbUrl) {
    ensureStore();
    mode = 'local-file';
    return mode;
  }

  try {
    const isLocalHost = /localhost|127\.0\.0\.1/i.test(dbUrl);
    const useSsl = process.env.DATABASE_SSL === 'false' ? false : !isLocalHost;

    pool = new Pool({
      connectionString: dbUrl,
      ssl: useSsl ? { rejectUnauthorized: false } : false,
      max: 5,
      idleTimeoutMillis: 30000,
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS cb_users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        first_login_at TIMESTAMPTZ NOT NULL,
        last_login_at TIMESTAMPTZ NOT NULL,
        login_count INTEGER NOT NULL DEFAULT 1,
        user_agent TEXT DEFAULT ''
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS cb_orders (
        id TEXT PRIMARY KEY,
        receipt TEXT NOT NULL,
        razorpay_order_id TEXT UNIQUE NOT NULL,
        razorpay_payment_id TEXT,
        status TEXT NOT NULL DEFAULT 'pending',
        razorpay_verified BOOLEAN NOT NULL DEFAULT FALSE,
        amount_paise INTEGER NOT NULL,
        amount_inr NUMERIC(12, 2) NOT NULL,
        currency TEXT NOT NULL DEFAULT 'INR',
        display_currency TEXT NOT NULL DEFAULT 'INR',
        display_subtotal NUMERIC(12, 2) NOT NULL DEFAULT 0,
        items JSONB NOT NULL DEFAULT '[]'::jsonb,
        customer JSONB NOT NULL DEFAULT '{}'::jsonb,
        failure_reason TEXT,
        created_at TIMESTAMPTZ NOT NULL,
        verified_at TIMESTAMPTZ,
        failed_at TIMESTAMPTZ
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS cb_tickets (
        id TEXT PRIMARY KEY,
        ticket_id TEXT UNIQUE NOT NULL,
        topic TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT DEFAULT '',
        order_ref TEXT DEFAULT '',
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL
      );
    `);

    mode = 'postgres';
    console.log('[Storage] Connected to permanent PostgreSQL database.');
    return mode;
  } catch (err) {
    console.error('[Storage] PostgreSQL connection failed, falling back to local disk:', err.message);
    pool = null;
    ensureStore();
    mode = 'local-file';
    return mode;
  }
};

export const getStorageMode = () => mode;

const mapOrderRow = (r) => ({
  id: r.id,
  receipt: r.receipt,
  razorpayOrderId: r.razorpay_order_id,
  razorpayPaymentId: r.razorpay_payment_id,
  status: r.status,
  razorpayVerified: Boolean(r.razorpay_verified),
  amountPaise: Number(r.amount_paise),
  amountInr: Number(r.amount_inr),
  currency: r.currency,
  displayCurrency: r.display_currency,
  displaySubtotal: Number(r.display_subtotal),
  items: Array.isArray(r.items) ? r.items : [],
  customer: r.customer && typeof r.customer === 'object' ? r.customer : {},
  failureReason: r.failure_reason,
  createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : r.created_at,
  verifiedAt: r.verified_at instanceof Date ? r.verified_at.toISOString() : r.verified_at,
  failedAt: r.failed_at instanceof Date ? r.failed_at.toISOString() : r.failed_at,
});

const mapUserRow = (r) => ({
  id: r.id,
  email: r.email,
  firstLoginAt: r.first_login_at instanceof Date ? r.first_login_at.toISOString() : r.first_login_at,
  lastLoginAt: r.last_login_at instanceof Date ? r.last_login_at.toISOString() : r.last_login_at,
  loginCount: Number(r.login_count),
  userAgent: r.user_agent || '',
});

export const recordUserLogin = async ({ email, userAgent }) => {
  const now = new Date().toISOString();
  const id = `usr_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  if (mode === 'postgres' && pool) {
    await pool.query(
      `
      INSERT INTO cb_users (id, email, first_login_at, last_login_at, login_count, user_agent)
      VALUES ($1, $2, $3, $3, 1, $4)
      ON CONFLICT (email) DO UPDATE SET
        last_login_at = EXCLUDED.last_login_at,
        login_count = cb_users.login_count + 1,
        user_agent = CASE WHEN EXCLUDED.user_agent <> '' THEN EXCLUDED.user_agent ELSE cb_users.user_agent END;
      `,
      [id, email, now, userAgent || ''],
    );
    return;
  }

  const store = readStore();
  const existing = store.users.find((u) => u.email === email);
  if (existing) {
    existing.lastLoginAt = now;
    existing.loginCount = (existing.loginCount || 1) + 1;
    existing.userAgent = userAgent || existing.userAgent;
  } else {
    store.users.unshift({
      id,
      email,
      firstLoginAt: now,
      lastLoginAt: now,
      loginCount: 1,
      userAgent: userAgent || '',
    });
  }
  writeStore(store);
};

export const createPendingOrder = async (order) => {
  if (mode === 'postgres' && pool) {
    await pool.query(
      `
      INSERT INTO cb_orders (
        id, receipt, razorpay_order_id, razorpay_payment_id, status, razorpay_verified,
        amount_paise, amount_inr, currency, display_currency, display_subtotal,
        items, customer, failure_reason, created_at, verified_at
      ) VALUES (
        $1, $2, $3, NULL, 'pending', FALSE,
        $4, $5, $6, $7, $8,
        $9::jsonb, $10::jsonb, NULL, $11, NULL
      )
      `,
      [
        order.id,
        order.receipt,
        order.razorpayOrderId,
        order.amountPaise,
        order.amountInr,
        order.currency,
        order.displayCurrency,
        order.displaySubtotal,
        JSON.stringify(order.items),
        JSON.stringify(order.customer),
        order.createdAt,
      ],
    );
    return;
  }

  const store = readStore();
  store.orders.unshift(order);
  writeStore(store);
};

export const markOrderFailed = async (razorpayOrderId, reason) => {
  const now = new Date().toISOString();
  if (mode === 'postgres' && pool) {
    await pool.query(
      `
      UPDATE cb_orders
      SET status = 'failed', failure_reason = $2, failed_at = $3
      WHERE razorpay_order_id = $1 AND razorpay_verified = FALSE
      `,
      [razorpayOrderId, reason, now],
    );
    return;
  }

  const store = readStore();
  const order = store.orders.find((o) => o.razorpayOrderId === razorpayOrderId);
  if (order && !order.razorpayVerified) {
    order.status = 'failed';
    order.failureReason = reason;
    order.failedAt = now;
    writeStore(store);
  }
};

export const markOrderVerified = async (razorpayOrderId, paymentId, verifiedAt) => {
  if (mode === 'postgres' && pool) {
    await pool.query(
      `
      UPDATE cb_orders
      SET status = 'paid_verified',
          razorpay_verified = TRUE,
          razorpay_payment_id = $2,
          verified_at = $3,
          failure_reason = NULL
      WHERE razorpay_order_id = $1
      `,
      [razorpayOrderId, paymentId, verifiedAt],
    );
    return;
  }

  const store = readStore();
  const existing = store.orders.find((o) => o.razorpayOrderId === razorpayOrderId);
  if (existing) {
    existing.status = 'paid_verified';
    existing.razorpayVerified = true;
    existing.razorpayPaymentId = paymentId;
    existing.verifiedAt = verifiedAt;
    existing.failureReason = null;
    writeStore(store);
  }
};

export const getAllUsers = async () => {
  if (mode === 'postgres' && pool) {
    const res = await pool.query('SELECT * FROM cb_users ORDER BY last_login_at DESC');
    return res.rows.map(mapUserRow);
  }
  const store = readStore();
  return [...store.users].sort((a, b) =>
    String(b.lastLoginAt).localeCompare(String(a.lastLoginAt)),
  );
};

export const getAllOrders = async () => {
  if (mode === 'postgres' && pool) {
    const res = await pool.query('SELECT * FROM cb_orders ORDER BY created_at DESC');
    return res.rows.map(mapOrderRow);
  }
  const store = readStore();
  return [...store.orders].sort((a, b) =>
    String(b.createdAt).localeCompare(String(a.createdAt)),
  );
};

const mapTicketRow = (r) => ({
  id: r.id,
  ticketId: r.ticket_id,
  topic: r.topic,
  name: r.name,
  email: r.email,
  phone: r.phone || '',
  orderRef: r.order_ref || '',
  message: r.message,
  createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : r.created_at,
});

export const createSupportTicket = async (ticket) => {
  if (mode === 'postgres' && pool) {
    await pool.query(
      `
      INSERT INTO cb_tickets (id, ticket_id, topic, name, email, phone, order_ref, message, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      `,
      [
        ticket.id,
        ticket.ticketId,
        ticket.topic,
        ticket.name,
        ticket.email,
        ticket.phone || '',
        ticket.orderRef || '',
        ticket.message,
        ticket.createdAt,
      ],
    );
    return;
  }

  const store = readStore();
  store.tickets.unshift(ticket);
  writeStore(store);
};

export const getAllTickets = async () => {
  if (mode === 'postgres' && pool) {
    const res = await pool.query('SELECT * FROM cb_tickets ORDER BY created_at DESC');
    return res.rows.map(mapTicketRow);
  }
  const store = readStore();
  return [...store.tickets].sort((a, b) =>
    String(b.createdAt).localeCompare(String(a.createdAt)),
  );
};
