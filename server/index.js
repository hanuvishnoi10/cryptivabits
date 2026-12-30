import 'dotenv/config';
import crypto from 'node:crypto';
import cors from 'cors';
import express from 'express';
import Razorpay from 'razorpay';
import {
  createCoupon,
  createPendingOrder,
  createSupportTicket,
  deleteCouponById,
  findCouponByCode,
  getAllCoupons,
  getAllOrders,
  getAllTickets,
  getAllUsers,
  getStorageMode,
  initStorage,
  markOrderFailed,
  markOrderVerified,
  recordUserLogin,
  toggleCouponActive,
} from './storage.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
  }),
);
app.use(express.json({ limit: '1mb' }));

app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Invalid JSON request body' });
    return;
  }
  next(err);
});

const getCredentials = () => ({
  keyId: process.env.RAZORPAY_KEY_ID || '',
  keySecret: process.env.RAZORPAY_KEY_SECRET || '',
});

const getAdminConfig = () => ({
  username: process.env.ADMIN_USERNAME || 'admin',
  password: process.env.ADMIN_PASSWORD || '',
  sessionSecret:
    process.env.ADMIN_SESSION_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    '',
});

const getRazorpayClient = () => {
  const { keyId, keySecret } = getCredentials();
  if (!keyId || !keySecret) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
};

const safeEqual = (a, b) => {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
};

const signAdminToken = (username) => {
  const { sessionSecret } = getAdminConfig();
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      iat: Date.now(),
      exp: Date.now() + 12 * 60 * 60 * 1000, // 12h
    }),
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', sessionSecret)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
};

const verifyAdminToken = (token) => {
  const { sessionSecret } = getAdminConfig();
  if (!token || !sessionSecret) return null;
  const parts = String(token).split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', sessionSecret)
    .update(payload)
    .digest('base64url');
  if (!safeEqual(sig, expectedSig)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || Date.now() > decoded.exp) return null;
    return decoded;
  } catch {
    return null;
  }
};

const requireAdmin = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const decoded = verifyAdminToken(token);
  if (!decoded) {
    res.status(401).json({ error: 'Unauthorized. Please log in as admin.' });
    return;
  }
  req.adminUser = decoded.sub;
  next();
};

const sanitizeText = (val, maxLen = 200) =>
  typeof val === 'string' ? val.trim().slice(0, maxLen) : '';

const validateCustomer = (customer) => {
  if (!customer || typeof customer !== 'object') {
    return { valid: false, error: 'Shipping and customer details are required.' };
  }
  const clean = {
    fullName: sanitizeText(customer.fullName, 120),
    email: sanitizeText(customer.email, 160),
    phone: sanitizeText(customer.phone, 40),
    addressLine1: sanitizeText(customer.addressLine1, 220),
    addressLine2: sanitizeText(customer.addressLine2, 220),
    city: sanitizeText(customer.city, 100),
    state: sanitizeText(customer.state, 100),
    pincode: sanitizeText(customer.pincode, 20),
    country: sanitizeText(customer.country, 80) || 'India',
    notes: sanitizeText(customer.notes, 400),
  };

  if (!clean.fullName) return { valid: false, error: 'Full name is required for shipment.' };
  if (!clean.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return { valid: false, error: 'A valid email address is required.' };
  }
  if (!clean.phone || clean.phone.replace(/\D/g, '').length < 7) {
    return { valid: false, error: 'A valid phone / WhatsApp number is required.' };
  }
  if (!clean.addressLine1) return { valid: false, error: 'Shipping street address is required.' };
  if (!clean.city) return { valid: false, error: 'City is required.' };
  if (!clean.state) return { valid: false, error: 'State / Province is required.' };
  if (!clean.pincode) return { valid: false, error: 'PIN / Postal code is required.' };
  if (!clean.country) return { valid: false, error: 'Country is required.' };

  return { valid: true, customer: clean };
};

app.get('/api/health', (_req, res) => {
  const { keyId, keySecret } = getCredentials();
  const { password } = getAdminConfig();
  res.json({
    status: 'ok',
    razorpayConfigured: Boolean(keyId && keySecret),
    adminConfigured: Boolean(password),
    storageMode: getStorageMode(),
  });
});

// Record user login activity (never stores passwords)
app.post('/api/record-login', async (req, res) => {
  try {
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Valid email is required.' });
      return;
    }

    const userAgent = sanitizeText(req.headers['user-agent'] || '', 240);
    await recordUserLogin({ email, userAgent });
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('[record-login error]', err);
    res.status(500).json({ error: 'Failed to record login event.' });
  }
});

const computeCouponDiscount = (coupon, subtotalInr) => {
  if (!coupon) return { ok: false, error: 'Coupon code not found.' };
  if (!coupon.active) return { ok: false, error: 'This coupon code is no longer active.' };
  if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
    return { ok: false, error: 'This coupon code has reached its usage limit.' };
  }
  if (subtotalInr < (coupon.minOrderInr || 0)) {
    return {
      ok: false,
      error: `Minimum order of ₹${Number(coupon.minOrderInr).toLocaleString('en-IN')} required for ${coupon.code}.`,
    };
  }
  const rawDiscount =
    coupon.discountType === 'percent'
      ? Math.round((subtotalInr * Number(coupon.discountValue)) / 100)
      : Math.round(Number(coupon.discountValue));

  const maxAllowed = Math.max(0, Math.floor(subtotalInr) - 1);
  const discountInr = Math.min(Math.max(0, rawDiscount), maxAllowed);
  const finalAmountInr = Math.max(1, Math.round(subtotalInr) - discountInr);

  return { ok: true, discountInr, finalAmountInr };
};

// Public: validate coupon code on checkout
app.post('/api/coupons/validate', async (req, res) => {
  try {
    const code = sanitizeText(req.body?.code, 40).toUpperCase();
    const amountInr = Number(req.body?.amountInr);
    if (!code) {
      res.status(400).json({ error: 'Please enter a coupon code.' });
      return;
    }
    if (!Number.isFinite(amountInr) || amountInr < 1) {
      res.status(400).json({ error: 'Invalid cart total.' });
      return;
    }

    const coupon = await findCouponByCode(code);
    const result = computeCouponDiscount(coupon, amountInr);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }

    res.status(200).json({
      valid: true,
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discountInr: result.discountInr,
      finalAmountInr: result.finalAmountInr,
    });
  } catch (err) {
    console.error('[coupon validate error]', err);
    res.status(500).json({ error: 'Failed to validate coupon code.' });
  }
});

// STEP 1: Create Razorpay Order & persist pending checkout + shipment details
app.post('/api/create-order', async (req, res) => {
  try {
    const razorpay = getRazorpayClient();
    if (!razorpay) {
      res.status(401).json({
        error: 'Razorpay credentials are not configured on the server.',
      });
      return;
    }

    const {
      amount,
      currency = 'INR',
      receipt,
      customer,
      items,
      displayCurrency,
      displaySubtotal,
      couponCode,
    } = req.body ?? {};

    let amountPaise = Number(amount);
    if (!Number.isFinite(amountPaise) || !Number.isInteger(amountPaise) || amountPaise < 100) {
      res.status(400).json({
        error: 'Invalid amount. Must be an integer of at least 100 paise.',
      });
      return;
    }

    const normalizedCurrency = String(currency).trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(normalizedCurrency)) {
      res.status(400).json({
        error: 'Invalid currency code. Expected a 3-letter ISO code such as INR.',
      });
      return;
    }

    const customerCheck = validateCustomer(customer);
    if (!customerCheck.valid) {
      res.status(400).json({ error: customerCheck.error });
      return;
    }

    // Re-validate coupon server-side if provided
    let appliedCouponCode = null;
    let appliedDiscountInr = 0;
    const rawCouponCode = sanitizeText(couponCode, 40).toUpperCase();
    if (rawCouponCode) {
      const coupon = await findCouponByCode(rawCouponCode);
      const baseInr = Math.round(amountPaise / 100);
      const calc = computeCouponDiscount(coupon, baseInr);
      if (!calc.ok) {
        res.status(400).json({ error: calc.error });
        return;
      }
      appliedCouponCode = coupon.code;
      appliedDiscountInr = calc.discountInr;
      amountPaise = Math.round(calc.finalAmountInr * 100);
    }

    if (amountPaise < 100) {
      res.status(400).json({ error: 'Final payable amount must be at least 100 paise.' });
      return;
    }

    const safeItems = Array.isArray(items)
      ? items.slice(0, 50).map((it) => ({
          id: sanitizeText(it?.id, 100),
          name: sanitizeText(it?.name, 160),
          variant: sanitizeText(it?.variant, 160),
          quantity: Math.max(1, Math.floor(Number(it?.quantity) || 1)),
          unitPriceUsd: Number(it?.price) || 0,
        }))
      : [];

    const safeReceipt =
      typeof receipt === 'string' && receipt.trim()
        ? receipt.trim().slice(0, 40)
        : `rcpt_${Date.now()}`;

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: normalizedCurrency,
      receipt: safeReceipt,
    });

    await createPendingOrder({
      id: `ord_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      receipt: safeReceipt,
      razorpayOrderId: order.id,
      razorpayPaymentId: null,
      status: 'pending',
      razorpayVerified: false,
      amountPaise: order.amount,
      amountInr: order.amount / 100,
      currency: order.currency,
      displayCurrency: sanitizeText(displayCurrency, 10) || order.currency,
      displaySubtotal: Number(displaySubtotal) || 0,
      couponCode: appliedCouponCode,
      discountInr: appliedDiscountInr,
      items: safeItems,
      customer: customerCheck.customer,
      failureReason: null,
      createdAt: new Date().toISOString(),
      verifiedAt: null,
    });

    res.status(200).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      couponCode: appliedCouponCode,
      discountInr: appliedDiscountInr,
    });
  } catch (err) {
    const statusCode = Number(err?.statusCode);
    const description =
      err?.error?.description ||
      err?.message ||
      'Failed to create Razorpay order.';

    if (
      statusCode === 401 ||
      /authentication|unauthorized|invalid key/i.test(String(description))
    ) {
      res.status(401).json({
        error: 'Razorpay authentication failed. Check server credentials.',
      });
      return;
    }

    console.error('[Razorpay create-order error]', err);
    res.status(500).json({ error: description });
  }
});

// Log payment.failed event for admin visibility
app.post('/api/payment-failed', async (req, res) => {
  try {
    const orderId = sanitizeText(req.body?.razorpay_order_id, 100);
    const reason = sanitizeText(req.body?.reason, 300) || 'Payment failed';
    if (!orderId) {
      res.status(400).json({ error: 'Order ID is required.' });
      return;
    }
    await markOrderFailed(orderId, reason);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('[payment-failed error]', err);
    res.status(500).json({ error: 'Failed to record payment failure.' });
  }
});

// STEP 3: Verify Razorpay Payment Signature & mark order paid_verified permanently
app.post('/api/verify-payment', async (req, res) => {
  try {
    const { keySecret } = getCredentials();
    if (!keySecret) {
      res.status(401).json({
        success: false,
        error: 'Razorpay secret is not configured on the server.',
      });
      return;
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body ?? {};

    if (
      typeof razorpay_order_id !== 'string' ||
      !razorpay_order_id.trim() ||
      typeof razorpay_payment_id !== 'string' ||
      !razorpay_payment_id.trim() ||
      typeof razorpay_signature !== 'string' ||
      !razorpay_signature.trim()
    ) {
      res.status(400).json({
        success: false,
        error: 'Missing required payment verification fields.',
      });
      return;
    }

    const cleanOrderId = razorpay_order_id.trim();
    const cleanPaymentId = razorpay_payment_id.trim();
    const cleanSignature = razorpay_signature.trim();

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${cleanOrderId}|${cleanPaymentId}`)
      .digest('hex');

    const isMatch = safeEqual(expectedSignature, cleanSignature);

    if (!isMatch) {
      res.status(400).json({
        success: false,
        verified: false,
        error: 'Invalid payment signature. Order was not marked as paid.',
      });
      return;
    }

    const now = new Date().toISOString();
    await markOrderVerified(cleanOrderId, cleanPaymentId, now);

    res.status(200).json({
      success: true,
      verified: true,
      order_id: cleanOrderId,
      payment_id: cleanPaymentId,
      verified_at: now,
    });
  } catch (err) {
    console.error('[verify-payment error]', err);
    res.status(500).json({ success: false, error: 'Failed to verify payment.' });
  }
});

// Admin Auth
app.post('/api/admin/login', (req, res) => {
  const { username, password } = getAdminConfig();
  if (!password) {
    res.status(500).json({
      error: 'ADMIN_PASSWORD is not configured on the server.',
    });
    return;
  }

  const inputUser = sanitizeText(req.body?.username, 80);
  const inputPass = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!safeEqual(inputUser, username) || !safeEqual(inputPass, password)) {
    res.status(401).json({ error: 'Invalid admin username or password.' });
    return;
  }

  const token = signAdminToken(username);
  res.status(200).json({ token, username });
});

// Save Contact Support "Send Us a Message" ticket permanently
app.post('/api/support-ticket', async (req, res) => {
  try {
    const topic = sanitizeText(req.body?.topic, 120) || 'General Question';
    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160);
    const phone = sanitizeText(req.body?.phone, 40);
    const orderRef = sanitizeText(req.body?.orderRef, 80);
    const message = sanitizeText(req.body?.message, 2000);

    if (!name) {
      res.status(400).json({ error: 'Full name is required.' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'A valid email address is required.' });
      return;
    }
    if (!message) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    const ticketId = `CB-${Math.floor(100000 + Math.random() * 900000)}`;
    await createSupportTicket({
      id: `tkt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      ticketId,
      topic,
      name,
      email,
      phone,
      orderRef,
      message,
      createdAt: new Date().toISOString(),
    });

    res.status(200).json({ success: true, ticketId });
  } catch (err) {
    console.error('[support-ticket error]', err);
    res.status(500).json({ error: 'Failed to submit support message.' });
  }
});

app.get('/api/admin/dashboard', requireAdmin, async (_req, res) => {
  try {
    const [users, orders, tickets, coupons] = await Promise.all([
      getAllUsers(),
      getAllOrders(),
      getAllTickets(),
      getAllCoupons(),
    ]);
    const verifiedOrders = orders.filter(
      (o) => o.status === 'paid_verified' && o.razorpayVerified,
    );
    const pendingOrders = orders.filter((o) => o.status !== 'paid_verified');
    const totalRevenueInr = verifiedOrders.reduce((sum, o) => sum + (Number(o.amountInr) || 0), 0);

    res.json({
      storageMode: getStorageMode(),
      stats: {
        totalUsers: users.length,
        totalCheckouts: orders.length,
        verifiedOrders: verifiedOrders.length,
        pendingOrFailed: pendingOrders.length,
        totalTickets: tickets.length,
        activeCoupons: coupons.filter((c) => c.active).length,
        totalRevenueInr,
      },
      users,
      orders,
      verifiedOrders,
      tickets,
      coupons,
    });
  } catch (err) {
    console.error('[admin dashboard error]', err);
    res.status(500).json({ error: 'Failed to load admin records.' });
  }
});

// Admin Coupon Management
app.post('/api/admin/coupons', requireAdmin, async (req, res) => {
  try {
    const code = sanitizeText(req.body?.code, 40)
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, '');
    const discountType = req.body?.discountType === 'percent' ? 'percent' : 'fixed';
    const discountValue = Number(req.body?.discountValue);
    const minOrderInr = Math.max(0, Number(req.body?.minOrderInr) || 0);
    const maxUsesRaw = req.body?.maxUses;
    const maxUses =
      maxUsesRaw === '' || maxUsesRaw === null || maxUsesRaw === undefined
        ? null
        : Math.max(1, Math.floor(Number(maxUsesRaw)));

    if (!code || code.length < 3) {
      res.status(400).json({ error: 'Coupon code must be at least 3 letters/numbers.' });
      return;
    }
    if (!Number.isFinite(discountValue) || discountValue <= 0) {
      res.status(400).json({ error: 'Discount value must be greater than 0.' });
      return;
    }
    if (discountType === 'percent' && discountValue > 99) {
      res.status(400).json({ error: 'Percentage discount must be between 1 and 99.' });
      return;
    }
    if (maxUses !== null && (!Number.isFinite(maxUses) || maxUses < 1)) {
      res.status(400).json({ error: 'Max uses must be a positive number or left blank.' });
      return;
    }

    const existing = await findCouponByCode(code);
    if (existing) {
      res.status(409).json({ error: `Coupon code "${code}" already exists.` });
      return;
    }

    const created = await createCoupon({
      id: `cpn_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      code,
      discountType,
      discountValue,
      minOrderInr,
      maxUses,
      usedCount: 0,
      active: true,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ coupon: created });
  } catch (err) {
    console.error('[admin create coupon error]', err);
    res.status(500).json({ error: 'Failed to create coupon.' });
  }
});

app.patch('/api/admin/coupons/:id', requireAdmin, async (req, res) => {
  try {
    const id = sanitizeText(req.params.id, 100);
    const active = Boolean(req.body?.active);
    const updated = await toggleCouponActive(id, active);
    if (!updated) {
      res.status(404).json({ error: 'Coupon not found.' });
      return;
    }
    res.status(200).json({ coupon: updated });
  } catch (err) {
    console.error('[admin toggle coupon error]', err);
    res.status(500).json({ error: 'Failed to update coupon.' });
  }
});

app.delete('/api/admin/coupons/:id', requireAdmin, async (req, res) => {
  try {
    const id = sanitizeText(req.params.id, 100);
    const deleted = await deleteCouponById(id);
    if (!deleted) {
      res.status(404).json({ error: 'Coupon not found.' });
      return;
    }
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('[admin delete coupon error]', err);
    res.status(500).json({ error: 'Failed to delete coupon.' });
  }
});

const startServer = async () => {
  const storageMode = await initStorage();
  app.listen(PORT, HOST, () => {
    console.log(
      `Cryptiva Bits payment & admin server listening on http://${HOST}:${PORT} (storage: ${storageMode})`,
    );
  });
};

startServer();
