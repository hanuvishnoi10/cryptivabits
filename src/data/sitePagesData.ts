export interface DocBlock {
  kind: 'h1' | 'h2' | 'h3' | 'li' | 'p' | 'blockquote';
  text: string;
}

export const SITE_DOCS: Record<string, DocBlock[]> = {
  "importantNotice": [
    {
      "kind": "h1",
      "text": "Important Notice – Purchase, Shipping & Warranty Reminder"
    },
    {
      "kind": "p",
      "text": "Please review this notice before placing an order or submitting any return, refund, shipping, or warranty claim. All purchases and support requests are subject to our published [Terms & Conditions](/terms-and-conditions) , [Shipping Policy](/shipping-policy) , and [Return, Refund & Warranty Policy](/return-refund-warranty-policy) ."
    },
    {
      "kind": "h2",
      "text": "1. Return Eligibility & Return Shipping"
    },
    {
      "kind": "p",
      "text": "For eligible returns, the device must remain unused, unactivated, not bound to any account, and returned with its original packaging and all accessories. Unless the item is confirmed by us to be defective or covered under our Shipping Policy, return shipping costs are the customer’s responsibility."
    },
    {
      "kind": "h2",
      "text": "2. Delivery Estimates"
    },
    {
      "kind": "p",
      "text": "All ETAs are shown in business days and are estimates only. Most parcels arrive within the ETA range. However, in international shipping, public holidays, weather conditions, customs clearance, and local carrier processing may affect the actual delivery time."
    },
    {
      "kind": "p",
      "text": "If your order is time-sensitive or needed by a specific date, please consider this carefully before placing the order."
    },
    {
      "kind": "p",
      "text": "[Important shipping notice and customs delay](/faq?questionId=0659bac4-8e0c-4569-9465-18b158733c2e)"
    },
    {
      "kind": "h2",
      "text": "3. Shipping, Failed Delivery & Damage Claims"
    },
    {
      "kind": "p",
      "text": "Shipping, failed delivery, and damage-on-arrival cases are handled according to our Shipping Policy."
    },
    {
      "kind": "p",
      "text": "For shipping or packaging damage claims, a single continuous unboxing video is required. The video must clearly show the outer package, opening process, internal packaging, and product condition in one unedited recording. Claims may be denied if the required evidence is missing, incomplete, edited, or does not clearly verify the package condition."
    },
    {
      "kind": "h2",
      "text": "4.  Wi-Fi + 4G Version IoT SIM Card Requirement"
    },
    {
      "kind": "p",
      "text": "The Wi-Fi + 4G version requires a compatible IoT SIM card that supports 4G LTE and LTE CAT-1.    [more details](/faq?questionId=488f943b-3675-4a07-ac05-2320a318cb42)"
    },
    {
      "kind": "h2",
      "text": "5. Defect & Warranty Claims"
    },
    {
      "kind": "p",
      "text": "To help us resolve your issue quickly, we may ask for supporting details to confirm defect or warranty claims. This may include photos, videos, device info, battery & SIM/network info, troubleshooting steps, or other verification requested by our support team.  Warranty or replacement service will only be provided after the issue is reviewed and confirmed by us."
    },
    {
      "kind": "h2",
      "text": "6. Please Follow the Published Procedures"
    },
    {
      "kind": "p",
      "text": "We apply the same procedures to all customers. If you are unable or unwilling to follow the published policies and procedures, we respectfully ask you to reconsider your purchase before placing an order."
    },
    {
      "kind": "p",
      "text": "For details, please refer to our [Terms & Conditions](/terms-and-conditions) , [Shipping Policy](/shipping-policy) , and [Return, Refund & Warranty Policy](/return-refund-warranty-policy) ."
    },
    {
      "kind": "h3",
      "text": "Final interpretation rights reserved by Cryptiva Bits"
    }
  ],
  "terms": [
    {
      "kind": "h2",
      "text": "Terms & Conditions"
    },
    {
      "kind": "h3",
      "text": "Last updated: May 14, 2026"
    },
    {
      "kind": "p",
      "text": "Welcome to CryptivaBits.com, operated by CRYPTIVA BITS LIMITED (“we,” “us,” or “our”). By accessing or using our website, products, or services, you agree to these Terms & Conditions. If you do not agree, please discontinue use immediately."
    },
    {
      "kind": "h3",
      "text": "1. Eligibility & Use of the Website"
    },
    {
      "kind": "p",
      "text": "You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others. You must be at least 16 years old to use our website or make a purchase. Users under 18 should use the site only under the supervision of a parent or guardian."
    },
    {
      "kind": "p",
      "text": "2. Account Registration"
    },
    {
      "kind": "p",
      "text": "To access certain services (such as the backend panel or subscription management), you may need to create an account."
    },
    {
      "kind": "p",
      "text": "You are responsible for maintaining the confidentiality of your login information."
    },
    {
      "kind": "p",
      "text": "We reserve the right to suspend or terminate your account at our discretion if we detect misuse, fraud, or policy violations."
    },
    {
      "kind": "h3",
      "text": "3. Product Information & Availability"
    },
    {
      "kind": "p",
      "text": "We strive to display accurate product information, but typographical errors or inaccuracies may occur."
    },
    {
      "kind": "p",
      "text": "All product descriptions, images, and specifications are subject to change without prior notice. We may modify, suspend, or discontinue any product or service at any time without liability."
    },
    {
      "kind": "p",
      "text": "Mainland China Usage:"
    },
    {
      "kind": "p",
      "text": "We do not sell to or provide service for Mainland China. Please do not purchase this device for use in Mainland China. This device cannot be used in Mainland China. Any purchase, shipment, resale, or use of this device in Mainland China is at the customer’s own risk and does not qualify for any refund, return, warranty claim, replacement, compensation, service support, or payment dispute."
    },
    {
      "kind": "h3",
      "text": "4. Pricing & Payments"
    },
    {
      "kind": "p",
      "text": "Prices are displayed in USD unless otherwise stated. We accept secure payments processed through authorized third-party payment providers (such as credit/debit cards, Apple Pay, Google Pay, or other regional options)."
    },
    {
      "kind": "p",
      "text": "You agree to provide accurate billing and shipping information."
    },
    {
      "kind": "p",
      "text": "We reserve the right to refuse or cancel any order at our discretion, including but not limited to cases of suspected fraud, pricing errors, product availability issues, or violations of these Terms. If payment has already been processed, a refund will be issued to the original payment method. Non-refundable payment processing fees and/or shipping fees may be deducted where permitted by law."
    },
    {
      "kind": "p",
      "text": "All purchases are subject to our [Return, Refund & Warranty Policy ](/return-refund-warranty-policy) and [Shipping Policy](/shipping-policy) , which form part of these Terms. In case of any conflict, the Return, Refund & Warranty Policy and Shipping Policy shall prevail for matters related to returns, refunds, warranties, and shipping."
    },
    {
      "kind": "h3",
      "text": "5. Subscriptions, Credits & Digital Services"
    },
    {
      "kind": "p",
      "text": "Use of our AI services requires an active subscription or credits. Subscription renewals and credit usage are governed by their respective terms, as described on our website."
    },
    {
      "kind": "p",
      "text": "Once activated or used, digital subscriptions and credits are non-refundable."
    },
    {
      "kind": "p",
      "text": "We reserve the right to modify pricing, features, credit rates, or access to digital services on our platform, including suspending or discontinuing such services at our discretion. AI responses are generated by third-party models and may be inaccurate or incomplete."
    },
    {
      "kind": "h3",
      "text": "6. Intellectual Property"
    },
    {
      "kind": "p",
      "text": "All content on this website, including text, graphics, images, logos, and icons, is the property of CRYPTIVA BITS LIMITED or its licensors. You may not reproduce, distribute, or create derivative works without prior written consent."
    },
    {
      "kind": "p",
      "text": "If you believe any content on our website infringes your copyright, please contact us immediately at [support@cryptivabits.com](mailto:support@cryptivabits.com) with supporting details."
    },
    {
      "kind": "p",
      "text": "7. Resale and Official Affiliation"
    },
    {
      "kind": "p",
      "text": "We do not appoint or authorize any official resellers, distributors, agents, or partners unless explicitly stated on this website. Warranty and official customer support are provided only for products purchased directly through our official website."
    },
    {
      "kind": "p",
      "text": "Third parties may independently purchase and resell our products; however, such resale does not create any affiliation, partnership, endorsement, or authorization by us."
    },
    {
      "kind": "p",
      "text": "No purchaser or third party is permitted to represent themselves as an official reseller, distributor, partner, or representative of Cryptiva Bits without prior written authorization from us. We shall not be responsible for any claims, representations, warranties, or services provided by such third parties."
    },
    {
      "kind": "h3",
      "text": "8. User Content & Conduct"
    },
    {
      "kind": "p",
      "text": "If you upload or share any materials (such as files, feedback, or data), you grant us a non-exclusive, royalty-free license to use such materials solely for improving our products and services."
    },
    {
      "kind": "p",
      "text": "You agree not to: Upload or distribute any harmful, illegal, or infringing materials; Attempt to hack, reverse-engineer, or exploit any part of our website, systems, or devices; Use our website or devices for unauthorized or unethical purposes (e.g., fraudulent or dishonest purposes, or data manipulation)."
    },
    {
      "kind": "p",
      "text": "The device is a standard calculator with optional features accessed in a separate mode. Users are responsible for complying with local regulations and exam policies."
    },
    {
      "kind": "h3",
      "text": "9. Warranty Disclaimer"
    },
    {
      "kind": "p",
      "text": "Products come with a limited one-year hardware warranty covering manufacturing defects under normal use. AI, SIM card, offline file, and online features are provided “as is” without any warranties, express or implied, regarding availability, accuracy, or uninterrupted service."
    },
    {
      "kind": "p",
      "text": "We are not responsible for service interruptions, third-party API downtime, or data loss."
    },
    {
      "kind": "h3",
      "text": "10. Abuse, Fraud, or Misuse of Service"
    },
    {
      "kind": "p",
      "text": "We reserve the right, at our sole discretion, to refuse service, cancel orders, limit support, suspend accounts, or restrict access to any part of our services, including AI features, connectivity, and digital services, if we reasonably determine that a customer has engaged in abusive, fraudulent, or bad-faith behavior. This includes, but is not limited to, misuse of order or tracking information, unauthorized or misleading transactions, abuse of refund or support policies, harassment, or filing unwarranted payment disputes without first contacting our support team."
    },
    {
      "kind": "p",
      "text": "In such cases, we may take enforcement actions, including restricting or suspending access to services and associated accounts, devices, or payment methods."
    },
    {
      "kind": "p",
      "text": "These actions apply to service access only and do not affect the core functionality of the physical device. Such actions do not constitute a product defect or failure of delivery, and do not entitle the customer to any refund, replacement, or chargeback."
    },
    {
      "kind": "h3",
      "text": "11. Limitation of Liability"
    },
    {
      "kind": "p",
      "text": "To the fullest extent permitted by law, we are not liable for any indirect, incidental, or consequential damages arising from your use of our website or products. Our total liability shall not exceed the amount paid for the product or service giving rise to the claim."
    },
    {
      "kind": "h3",
      "text": "12. Governing Law"
    },
    {
      "kind": "p",
      "text": "These Terms shall be governed by and construed in accordance with the laws of the Hong Kong Special Administrative Region (SAR). Any disputes arising from or relating to these Terms shall be subject to the exclusive jurisdiction of the courts of Hong Kong SAR."
    },
    {
      "kind": "h3",
      "text": "13. Changes to These Terms"
    },
    {
      "kind": "p",
      "text": "We may update or modify these Terms at any time. Any changes will be effective immediately upon posting on this page, with the updated date indicated above. Continued use of our website constitutes acceptance of the revised Terms."
    },
    {
      "kind": "h3",
      "text": "Operated by CRYPTIVA BITS LIMITED, Hong Kong SAR."
    }
  ],
  "privacy": [
    {
      "kind": "h2",
      "text": "Privacy Policy"
    },
    {
      "kind": "h3",
      "text": "Last updated: March 5, 2026"
    },
    {
      "kind": "p",
      "text": "At CRYPTIVA BITS LIMITED (“we”, “us”, or “our”), we value and protect your privacy. This Privacy Policy explains how we collect, use, store, and safeguard your personal information when you use our website (CryptivaBits.com), our devices (the Cryptiva Bits AI Calculator), or any related digital services.​"
    },
    {
      "kind": "p",
      "text": "By using our website, creating an account, or activating a Cryptiva Bits device, you agree to the terms of this Privacy Policy."
    },
    {
      "kind": "h3",
      "text": "1. Information We Collect"
    },
    {
      "kind": "p",
      "text": "We may collect the following categories of information to provide and improve our products and services:"
    },
    {
      "kind": "p",
      "text": "Account Information: such as your name, email address, shipping address, and payment details when you create an account or place an order."
    },
    {
      "kind": "p",
      "text": "Device & Usage Data: including device identifiers, diagnostic data, and logs generated while using your Cryptiva Bits calculator or accessing your online dashboard."
    },
    {
      "kind": "p",
      "text": "Camera & File Features: when you use the photo or file upload functions, content is processed to provide the requested features and handled in accordance with this Privacy Policy."
    },
    {
      "kind": "p",
      "text": "Subscription & Cryptiva Bits SIM Data: including activation details, usage data, and status of AI or SIM subscriptions for connectivity and billing."
    },
    {
      "kind": "p",
      "text": "Cookies & Analytics Data: to help us understand website performance and improve user experience (see Section 6 below)."
    },
    {
      "kind": "h3",
      "text": "2. How We Use Your Information"
    },
    {
      "kind": "p",
      "text": "We use the collected information for the following purposes:"
    },
    {
      "kind": "p",
      "text": "To process, fulfill, and deliver your orders."
    },
    {
      "kind": "p",
      "text": "To enable AI, SIM, and subscription-based services."
    },
    {
      "kind": "p",
      "text": "To provide customer support and handle technical issues."
    },
    {
      "kind": "p",
      "text": "To improve device performance and develop new features."
    },
    {
      "kind": "p",
      "text": "To send important service or account notifications."
    },
    {
      "kind": "p",
      "text": "To send marketing or promotional materials only if you opt in."
    },
    {
      "kind": "p",
      "text": "We do not use your data for profiling or automated decision-making that produces legal effects."
    },
    {
      "kind": "h3",
      "text": "3. How We Protect Your Information"
    },
    {
      "kind": "p",
      "text": "We take data security seriously. We use reasonable administrative, technical, and physical safeguards designed to protect your information. Files and personal information are stored securely on controlled servers. We limit internal access to authorized personnel only. We never sell or rent your personal information to any third party."
    },
    {
      "kind": "h3",
      "text": "4. Third-Party Services"
    },
    {
      "kind": "p",
      "text": "Our products and services may rely on third-party providers for specific functions:"
    },
    {
      "kind": "p",
      "text": "AI Services: We may connect to APIs from OpenAI, Anthropic, Google, or other AI providers. These services have their own privacy policies and data practices."
    },
    {
      "kind": "p",
      "text": "Payment Processing: All payments are handled securely through certified payment processors (we do not store your full credit card details)."
    },
    {
      "kind": "p",
      "text": "Analytics & Hosting: Our website may use third-party analytics tools or cloud providers for operational purposes."
    },
    {
      "kind": "p",
      "text": "We encourage you to review the privacy policies of any third-party services linked to or used by our platform."
    },
    {
      "kind": "h3",
      "text": "5. Your Rights"
    },
    {
      "kind": "p",
      "text": "You have the following rights regarding your personal data:"
    },
    {
      "kind": "p",
      "text": "To access, update, or delete your account information at any time."
    },
    {
      "kind": "p",
      "text": "To withdraw consent for marketing communications."
    },
    {
      "kind": "p",
      "text": "To request a copy of the personal data we hold about you."
    },
    {
      "kind": "p",
      "text": "To contact us for data-related inquiries via [support@cryptivabits.com](mailto:support@cryptivabits.com) ."
    },
    {
      "kind": "p",
      "text": "We will respond to verified requests within a reasonable timeframe, in accordance with applicable privacy laws."
    },
    {
      "kind": "h3",
      "text": "6. Cookies and Tracking"
    },
    {
      "kind": "p",
      "text": "We use cookies and similar technologies to: Keep your login session active, remember your preferences and device settings, Measure website performance, and improve usability. You may manage or disable cookies through your browser settings, though certain features of the website may not function properly without them."
    },
    {
      "kind": "h3",
      "text": "7.  Data Retention"
    },
    {
      "kind": "p",
      "text": "We retain your information only for as long as necessary to: Provide the services you requested, comply with legal obligations, resolve disputes, and enforce our agreements. When data is no longer required, it will be securely deleted or anonymized."
    },
    {
      "kind": "h3",
      "text": "8. Data Transfers"
    },
    {
      "kind": "blockquote",
      "text": "Your information may be transferred to and stored on secure servers operated by Amazon Web Services (AWS) in data centers outside your country of residence. These transfers follow applicable data protection laws and use safeguards such as encryption, access control, and Standard Contractual Clauses (SCCs) where required. By using our services, you consent to these transfers, which enable us to provide reliable global connectivity and AI features."
    },
    {
      "kind": "h3",
      "text": "9. Children’s Privacy"
    },
    {
      "kind": "p",
      "text": "Our website and products are intended for general audiences and not directed toward children under 16. We do not knowingly collect personal information from minors. If you believe a minor has provided us with personal data without parental consent, please contact us, and we will promptly delete such information."
    },
    {
      "kind": "h3",
      "text": "10.  Changes to This Privacy Policy"
    },
    {
      "kind": "p",
      "text": "We may update this Privacy Policy from time to time. Any revisions will be posted on this page with an updated “Last updated” date. Continued use of our services after such changes constitutes acceptance of the updated policy."
    }
  ],
  "shipping": [
    {
      "kind": "h2",
      "text": "Shipping Policy"
    },
    {
      "kind": "h3",
      "text": "Last updated: Aug 26, 2026"
    },
    {
      "kind": "p",
      "text": "Thank you for shopping with Cryptiva Bits. Please review the shipping terms below before placing your order."
    },
    {
      "kind": "p",
      "text": "Where We Ship"
    },
    {
      "kind": "p",
      "text": "We offer international shipping to many countries and regions. Please enter your shipping address at checkout to check availability.​"
    },
    {
      "kind": "p",
      "text": "If the shipping fee shows $99,999, it means we do not ship to that location."
    },
    {
      "kind": "p",
      "text": "If shipping fee is $66,666, please join our Discord or email us so we can check availability for your address."
    },
    {
      "kind": "p",
      "text": "We do not ship to P.O. Boxes, military base addresses, or similar addresses."
    },
    {
      "kind": "p",
      "text": "Estimated Shipping Time & Tracking Information"
    },
    {
      "kind": "p",
      "text": "Processing time: Orders are usually processed and dispatched within 2 days after payment is confirmed."
    },
    {
      "kind": "p",
      "text": "Shipping time: ETA (Estimated Time of Arrival) depends on your location and the shipping option shown at checkout. All ETAs are shown in business days, excluding weekends and public holidays."
    },
    {
      "kind": "p",
      "text": "Once your order is dispatched, you will receive an email titled “Cryptiva Bits Tracking Number & Activation Code”, which includes your tracking number, tracking link, free 30-day AI Plan activation code, User Manual, and other order information."
    },
    {
      "kind": "p",
      "text": "The ETA usually starts the day after you receive this dispatch email, for example, when the tracking link shows the status “Shipment arrived at facility and measured.”"
    },
    {
      "kind": "p",
      "text": "All ETAs are estimates only. While most parcels arrive within the ETA range, holidays, weather, customs, and other factors may affect the actual delivery time. These factors are unfortunately outside of our control. If your order is time-sensitive or needed by a specific date, please consider this carefully before placing the order."
    },
    {
      "kind": "p",
      "text": "Address & Contact Information"
    },
    {
      "kind": "p",
      "text": "Customers are responsible for providing accurate shipping, contact, and customs information. We are not responsible for delays, failed delivery, or additional costs caused by incorrect or incomplete information."
    },
    {
      "kind": "p",
      "text": "Address changes can only be requested before dispatch. Once the shipping confirmation email has been sent, we cannot change the address from our side; customers should contact the local carrier directly with the tracking number for any address update, pickup arrangement, or delivery instruction change."
    },
    {
      "kind": "p",
      "text": "Customs & Duties"
    },
    {
      "kind": "p",
      "text": "For most orders, customs duties and import taxes are included. However, some countries or regions may still require additional customs information or import duties."
    },
    {
      "kind": "p",
      "text": "For example, South Korea requires a PCCC, and Indonesia may require import duties. If needed, we may contact you to assist with clearance. We are not responsible for delays or additional costs caused by customs procedures."
    },
    {
      "kind": "p",
      "text": "Delays"
    },
    {
      "kind": "p",
      "text": "While we aim to ship promptly, delays may occur due to weather, customs clearance, local carrier operations, regional regulations, or other factors outside our control. We will notify you by email if there is a significant delay."
    },
    {
      "kind": "p",
      "text": "Delivery Issues"
    },
    {
      "kind": "p",
      "text": "For many international shipments, returned or abandoned parcels may not be recoverable by the carrier.​"
    },
    {
      "kind": "p",
      "text": "Customer-Related Delivery Failure"
    },
    {
      "kind": "p",
      "text": "If delivery fails due to customer-related reasons, the customer may request a one-time replacement unit by paying a USD 30 handling fee plus the new shipping fee. If the customer declines these fees, or if the replacement shipment also fails delivery, no further reshipment, replacement, or refund will be issued."
    },
    {
      "kind": "p",
      "text": "Carrier-Related Delivery Failure"
    },
    {
      "kind": "p",
      "text": "If delivery fails due to carrier-related reasons, we may offer a one-time replacement shipment at our cost after review. Customers should monitor tracking closely, as signature service or proof of delivery may not be available for all shipments. If it cannot be located, please contact the local carrier first with your tracking number."
    },
    {
      "kind": "p",
      "text": "Device Restrictions for Failed Shipments"
    },
    {
      "kind": "p",
      "text": "For security and loss-prevention purposes, devices from failed, returned, abandoned, lost, or unrecoverable shipments may be restricted from activation or online services."
    },
    {
      "kind": "p",
      "text": "Damaged Packages"
    },
    {
      "kind": "p",
      "text": "If your order arrives damaged, please contact us at [support@cryptivabits.com](mailto:support@cryptivabits.com) within 48 hours of confirmed delivery with your order number."
    },
    {
      "kind": "p",
      "text": "For shipping or packaging damage claims, a single continuous unboxing video is required. The video must clearly show the outer package, opening process, internal packaging, and product condition in one unedited recording. Photos alone are not accepted for shipping or packaging damage claims. Claims may be denied if the required video is missing, incomplete, edited, or does not clearly verify the package condition."
    },
    {
      "kind": "p",
      "text": "Damage caused after delivery or due to improper handling is not covered."
    },
    {
      "kind": "p",
      "text": "Changes & Cancellations"
    },
    {
      "kind": "p",
      "text": "Orders can only be changed or canceled before dispatch. Once an order has been dispatched, it is final and cannot be changed or canceled. Shipping fees after dispatch generally are non-refundable."
    },
    {
      "kind": "p",
      "text": "Policy Updates"
    },
    {
      "kind": "p",
      "text": "We may update this Shipping Policy from time to time. The latest version will be posted on this page with the updated date."
    }
  ],
  "returnPolicy": [
    {
      "kind": "h2",
      "text": "Return, Refund & Warranty Policy"
    },
    {
      "kind": "h3",
      "text": "Last updated: Aug 23, 2026"
    },
    {
      "kind": "p",
      "text": "Thank you for choosing Cryptiva Bits. If you need to request a return, refund, or warranty service, please review the conditions below."
    },
    {
      "kind": "h3",
      "text": "General Policy"
    },
    {
      "kind": "p",
      "text": "We offer a 30-day return policy for eligible items. Return requests must be made within 30 days of confirmed delivery. Unless the item is confirmed by us to be defective or covered under our [Shipping Policy](/shipping-policy) , return shipping costs are the responsibility of the customer."
    },
    {
      "kind": "p",
      "text": "We accept returns only for items that have not been activated or bound to any account, and returned in their original packaging with all accessories. Any missing accessories may be deducted from the refund amount accordingly."
    },
    {
      "kind": "p",
      "text": "To start a return, please contact us with your order number and reason for return. Once your return is approved, we will provide instructions on where to send your package. Items sent back without prior approval may not be accepted.​"
    },
    {
      "kind": "p",
      "text": "Shipping, delivery, and damage-on-arrival cases are handled according to our Shipping Policy."
    },
    {
      "kind": "h3",
      "text": "Non-Returnable & Non-Refundable Items"
    },
    {
      "kind": "p",
      "text": "The following items and fees are generally non-returnable and non-refundable:"
    },
    {
      "kind": "p",
      "text": "Activated or account-bound devices"
    },
    {
      "kind": "p",
      "text": "AI credits and plans"
    },
    {
      "kind": "p",
      "text": "Shipping fees after an order has been dispatched"
    },
    {
      "kind": "p",
      "text": "Kickstarter campaign orders"
    },
    {
      "kind": "p",
      "text": "Products affected by unsupported regional use, including Mainland China"
    },
    {
      "kind": "p",
      "text": "Products or issues caused by misuse, unauthorized disassembly, modification, improper power supply, SIM/carrier incompatibility, or Terms & Conditions violations"
    },
    {
      "kind": "h2",
      "text": "Refunds"
    },
    {
      "kind": "p",
      "text": "Once we receive and inspect your return, we will notify you of the approval status. Approved refunds will be initiated to the original payment method within 3 business days. Your bank, card provider, or payment provider may require additional time to post the funds."
    },
    {
      "kind": "p",
      "text": "Shipping fees are non-refundable after an order has been dispatched."
    },
    {
      "kind": "h2",
      "text": "Warranty Coverage"
    },
    {
      "kind": "p",
      "text": "Our devices include a limited one-year warranty from the date of delivery. This warranty covers manufacturing defects in materials or workmanship under normal use only.​"
    },
    {
      "kind": "p",
      "text": "The warranty does not cover normal wear and tear, cosmetic damage, misuse, accidents, unauthorized disassembly or modification, improper power supply, SIM, carrier, or network compatibility issues, online services, or products purchased from unauthorized resellers or second-hand sources."
    },
    {
      "kind": "p",
      "text": "If an issue occurs during normal use, please contact us with your order number and a clear description of the issue. We may require photos, videos, diagnostic information, and troubleshooting results before confirming warranty eligibility. Warranty service will only be provided after the issue is reviewed and confirmed by us as a covered defect."
    },
    {
      "kind": "p",
      "text": "If a replacement is approved for a covered defect, we will cover the replacement reshipping cost. Approved warranty cases may be handled by repair, replacement, or other support at our discretion."
    },
    {
      "kind": "h2",
      "text": "Liability & Policy Updates"
    },
    {
      "kind": "p",
      "text": "Except where required by applicable law, this Policy applies as written. Nothing in this Policy excludes any mandatory rights under applicable law. Where applicable, any reduction in value of a returned product will be assessed by Cryptiva Bits after inspection, based on the returned product’s actual condition and extent of use. Our liability for any return, refund, or warranty claim will not exceed the original purchase price paid for the product."
    },
    {
      "kind": "p",
      "text": "We may update this Policy from time to time."
    }
  ]
};
