import { FormEvent, useEffect, useMemo, useState } from "react";

type Lang = "ar" | "en";
type View = "store" | "cart" | "checkout" | "contact" | "success";
type Product = {
  id: string;
  name: string;
  nameEn: string;
  program: "photoshop" | "illustrator";
  category: "fonts" | "image" | "wedding" | "cutting";
  description: string;
  descriptionEn: string;
  price: number;
  code: string;
  tone: string;
};
type Cart = Record<string, number>;

const BRAND = "البريهي للإعلان";
const WHATSAPP_NUMBER = "967770409696";
const SOCIAL = {
  facebook: "https://www.facebook.com/borihy.fb/",
  instagram: "https://www.instagram.com/borihy.insta/",
};
const PAYMENT_ACCOUNTS = {
  karimi: "103085408",
  jeeb: "880880",
};

const products: Product[] = [
  {
    id: "fontb",
    name: "FontB",
    nameEn: "FontB",
    program: "photoshop",
    category: "fonts",
    description: "إضافة خاصة بالخطوط تساعد المصمم على إدارة الخطوط واستخدامها بسرعة.",
    descriptionEn: "A dedicated font tool that helps designers manage and use fonts faster.",
    price: 3.5,
    code: "Fb",
    tone: "font",
  },
  {
    id: "4k-upscayl",
    name: "4K Upscayl",
    nameEn: "4K Upscayl",
    program: "photoshop",
    category: "image",
    description: "أداة احترافية لرفع جودة الصور وتحسين دقتها مع الحفاظ على التفاصيل.",
    descriptionEn: "A professional tool for upscaling images and improving resolution while preserving detail.",
    price: 25,
    code: "4K",
    tone: "upscale",
  },
  {
    id: "wedding-templates",
    name: "معالج قوالب الأفراح",
    nameEn: "Wedding Templates Processor",
    program: "photoshop",
    category: "wedding",
    description: "إضافة لإنشاء ومعالجة عدد من قوالب العرسان في الوقت نفسه.",
    descriptionEn: "Create and process multiple wedding templates at the same time.",
    price: 7,
    code: "Wp",
    tone: "wedding",
  },
  {
    id: "artjet-tools",
    name: "ArtJet-Tools",
    nameEn: "ArtJet-Tools",
    program: "illustrator",
    category: "cutting",
    description: "إضافة لتحضير أوامر القص وإنشاء الجسور داخل النصوص.",
    descriptionEn: "Prepare cutting commands and create bridges inside text for production workflows.",
    price: 12,
    code: "Ai",
    tone: "artjet",
  },
];

const copy = {
  ar: {
    nav: ["الرئيسية", "المنتجات", "لماذا نحن", "تواصل معنا"],
    cart: "السلة",
    heroBadge: "ملحقات احترافية للمصممين والمطابع",
    heroTitle1: "أدوات ذكية تختصر وقتك",
    heroTitle2: "وترفع جودة إبداعك",
    heroText: "إضافات مختارة لفوتوشوب وإليستريتور، طُوّرت لتسريع العمل ومنح المصمم نتائج أكثر دقة واحترافًا.",
    explore: "استكشف المنتجات",
    contact: "تواصل معنا",
    trust: ["تنزيل رقمي", "دعم فني", "تحديثات مستمرة"],
    storeBadge: "متجر الأدوات الرقمية",
    productsTitle: "المنتجات والإضافات المتاحة",
    productsText: "اختر الأداة المناسبة لعملك وابدأ بإنجاز أكثر سرعة ودقة.",
    filters: { all: "الكل", photoshop: "إضافات Photoshop", illustrator: "إضافات Illustrator", fonts: "أدوات الخطوط", image: "تحسين الصور" },
    program: { photoshop: "Adobe Photoshop", illustrator: "Adobe Illustrator" },
    details: "عرض التفاصيل",
    add: "إضافة إلى السلة",
    buy: "شراء الآن",
    added: "تمت إضافة المنتج إلى السلة",
    whyBadge: "خبرة تصنع الفرق",
    whyTitle: `لماذا تختار ${BRAND}؟`,
    whyText: "منتجات رقمية عملية صُممت انطلاقًا من احتياجات المصممين الحقيقية.",
    features: [
      ["أدوات عملية ومجربة", "إضافات موجهة لتسريع المهام اليومية وتحسين جودة التنفيذ."],
      ["شراء واضح وآمن", "خطوات طلب منظمة مع أكثر من طريقة دفع تناسبك."],
      ["دعم بعد الشراء", "مساندة فنية وتحديثات مستمرة للمنتجات المتاحة."],
    ],
    cartTitle: "سلة التسوق",
    cartEmpty: "سلتك فارغة حاليًا",
    cartEmptyText: "أضف المنتجات التي تناسب عملك ثم تابع إلى إتمام الشراء.",
    continueShopping: "متابعة التسوق",
    product: "المنتج",
    quantity: "الكمية",
    price: "السعر",
    remove: "حذف",
    total: "المجموع الإجمالي",
    checkout: "إتمام الشراء",
    checkoutTitle: "إتمام الطلب",
    checkoutText: "راجع منتجاتك، اختر طريقة الدفع، ثم أدخل بيانات الطلب.",
    payment: "طريقة الدفع",
    methods: { karimi: "بنك الكريمي", jeeb: "جيب", visa: "Visa Card" },
    paymentPlaceholder: "استخدم البيانات التالية لإتمام عملية التحويل، ثم أرفق صورة الإيصال.",
    fields: { name: "الاسم الكامل", phone: "رقم الهاتف", email: "البريد الإلكتروني", location: "الدولة أو المدينة", notes: "ملاحظات الطلب", transaction: "رقم عملية التحويل", receipt: "صورة إيصال الدفع" },
    chooseFile: "اختر صورة الإيصال",
    submit: "إرسال الطلب",
    required: "يرجى تعبئة الحقول المطلوبة واختيار طريقة الدفع.",
    successTitle: "تم إعداد طلبك بنجاح",
    successText: "احتفظ بملخص الطلب، ويمكن إرسال التفاصيل عبر واتساب بعد إعداد رقم المتجر.",
    summary: "ملخص الطلب",
    paymentMethod: "طريقة الدفع",
    whatsapp: "إرسال التفاصيل عبر واتساب",
    whatsappPending: "رقم واتساب غير مضاف بعد",
    home: "العودة إلى المتجر",
    contactTitle: "تواصل معنا",
    contactText: "سنكون سعداء بالإجابة عن استفساراتك ومساعدتك في اختيار الأداة المناسبة.",
    pending: "بانتظار إضافة الرابط",
    footerText: "أدوات رقمية احترافية للمصممين والمطابع، تُنجز العمل بسرعة ودقة.",
    supported: "البرامج المدعومة",
    service: "خدمة العملاء",
    info: "معلومات المتجر",
    rights: `© 2026 جميع الحقوق محفوظة لـ ${BRAND}.`,
    detailsTitle: "تفاصيل المنتج",
    close: "إغلاق",
    receiptSelected: "تم اختيار",
    paymentNotice: "تأكد من كتابة رقم عملية التحويل وإرفاق الإيصال.",
    accountNumber: "رقم الحساب",
    dollarAccount: "حساب الدولار",
    comingSoon: "قريبًا",
  },
  en: {
    nav: ["Home", "Products", "Why us", "Contact"],
    cart: "Cart",
    heroBadge: "Professional tools for designers and print shops",
    heroTitle1: "Smart tools that save time",
    heroTitle2: "and elevate your creativity",
    heroText: "Selected Photoshop and Illustrator extensions built to accelerate workflows and deliver more precise, professional results.",
    explore: "Explore products",
    contact: "Contact us",
    trust: ["Digital download", "Technical support", "Ongoing updates"],
    storeBadge: "Digital tools store",
    productsTitle: "Available products and extensions",
    productsText: "Choose the right tool and get more done with speed and precision.",
    filters: { all: "All", photoshop: "Photoshop extensions", illustrator: "Illustrator extensions", fonts: "Font tools", image: "Image enhancement" },
    program: { photoshop: "Adobe Photoshop", illustrator: "Adobe Illustrator" },
    details: "View details",
    add: "Add to cart",
    buy: "Buy now",
    added: "Product added to cart",
    whyBadge: "Experience that matters",
    whyTitle: `Why choose ${BRAND}?`,
    whyText: "Practical digital products created around the real needs of designers.",
    features: [
      ["Practical, tested tools", "Extensions designed to speed up daily tasks and improve output quality."],
      ["Clear, secure checkout", "An organized order flow with several convenient payment methods."],
      ["After-sale support", "Technical assistance and ongoing updates for available products."],
    ],
    cartTitle: "Shopping cart",
    cartEmpty: "Your cart is empty",
    cartEmptyText: "Add the tools you need, then continue to checkout.",
    continueShopping: "Continue shopping",
    product: "Product",
    quantity: "Quantity",
    price: "Price",
    remove: "Remove",
    total: "Order total",
    checkout: "Checkout",
    checkoutTitle: "Complete your order",
    checkoutText: "Review your products, select payment, and enter your order details.",
    payment: "Payment method",
    methods: { karimi: "Al-Kuraimi Bank", jeeb: "Jeeb", visa: "Visa Card" },
    paymentPlaceholder: "Use the details below to complete your transfer, then attach the receipt.",
    fields: { name: "Full name", phone: "Phone number", email: "Email address", location: "Country or city", notes: "Order notes", transaction: "Transfer reference", receipt: "Payment receipt" },
    chooseFile: "Choose receipt image",
    submit: "Submit order",
    required: "Please complete the required fields and select a payment method.",
    successTitle: "Your order is ready",
    successText: "Keep this order summary. WhatsApp sharing will be available once the store number is configured.",
    summary: "Order summary",
    paymentMethod: "Payment method",
    whatsapp: "Send details on WhatsApp",
    whatsappPending: "WhatsApp number not configured",
    home: "Back to store",
    contactTitle: "Contact us",
    contactText: "We are happy to answer your questions and help you choose the right tool.",
    pending: "Link pending",
    footerText: "Professional digital tools for designers and print shops—built for speed and precision.",
    supported: "Supported software",
    service: "Customer service",
    info: "Store information",
    rights: `© 2026 All rights reserved — ${BRAND}.`,
    detailsTitle: "Product details",
    close: "Close",
    receiptSelected: "Selected",
    paymentNotice: "Enter the transfer reference and attach your payment receipt.",
    accountNumber: "Account number",
    dollarAccount: "USD account",
    comingSoon: "Coming soon",
  },
};

function money(value: number) {
  return `$${value % 1 ? value.toFixed(2) : value.toFixed(0)} USD`;
}

export default function App() {
  const [lang, setLang] = useState<Lang>("ar");
  const [view, setView] = useState<View>("store");
  const [filter, setFilter] = useState("all");
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const [payment, setPayment] = useState("");
  const [receipt, setReceipt] = useState("");
  const [formError, setFormError] = useState("");
  const [order, setOrder] = useState<{ total: number; payment: string; items: { product: Product; qty: number }[] } | null>(null);
  const t = copy[lang];

  useEffect(() => {
    const saved = localStorage.getItem("alburaihi-cart");
    const savedLang = localStorage.getItem("alburaihi-lang") as Lang | null;
    if (saved) {
      try { setCart(JSON.parse(saved)); } catch { /* ignore invalid local data */ }
    }
    if (savedLang === "ar" || savedLang === "en") setLang(savedLang);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("alburaihi-cart", JSON.stringify(cart));
    localStorage.setItem("alburaihi-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [cart, lang, ready]);

  const cartItems = useMemo(() => products.filter((p) => cart[p.id]).map((product) => ({ product, qty: cart[product.id] })), [cart]);
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const filtered = products.filter((p) => filter === "all" || p.program === filter || p.category === filter);

  const go = (next: View) => {
    setView(next);
    setSelected(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const add = (product: Product, direct = false) => {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }));
    if (direct) {
      setTimeout(() => go("checkout"), 0);
    } else {
      setToast(t.added);
      window.setTimeout(() => setToast(""), 2200);
    }
  };

  const changeQty = (id: string, delta: number) => {
    setCart((current) => {
      const qty = Math.max(0, (current[id] || 0) + delta);
      const next = { ...current };
      if (qty === 0) delete next[id]; else next[id] = qty;
      return next;
    });
  };

  const submitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!payment || !data.get("name") || !data.get("phone") || !data.get("email") || !data.get("location")) {
      setFormError(t.required);
      return;
    }
    setOrder({ total, payment: t.methods[payment as keyof typeof t.methods], items: cartItems });
    setFormError("");
    setCart({});
    go("success");
  };

  const whatsappText = order
    ? `${BRAND}\n${t.summary}\n${order.items.map(({ product, qty }) => `${lang === "ar" ? product.name : product.nameEn} × ${qty} — ${money(product.price * qty)}`).join("\n")}\n${t.total}: ${money(order.total)}\n${t.paymentMethod}: ${order.payment}`
    : "";

  return (
    <main className={lang === "en" ? "ltr" : "rtl"}>
      <header className="site-header">
        <button className="brand" onClick={() => go("store")} aria-label={BRAND}>
          <img src="/alburaihi-logo.png" alt={BRAND} />
        </button>
        <nav aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
          <button onClick={() => go("store")}>{t.nav[0]}</button>
          <button onClick={() => { go("store"); setTimeout(() => document.getElementById("products")?.scrollIntoView(), 0); }}>{t.nav[1]}</button>
          <button onClick={() => { go("store"); setTimeout(() => document.getElementById("why")?.scrollIntoView(), 0); }}>{t.nav[2]}</button>
          <button onClick={() => go("contact")}>{t.nav[3]}</button>
        </nav>
        <div className="header-actions">
          <button className="lang-button" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "AR"}</button>
          <button className="cart-button" onClick={() => go("cart")} aria-label={`${t.cart}: ${cartCount}`}>
            <span className="cart-icon">🛒</span><span className="cart-label">{t.cart}</span>
            {cartCount > 0 && <b>{cartCount}</b>}
          </button>
        </div>
      </header>

      {view === "store" && (
        <>
          <section className="hero">
            <div className="hero-glow" />
            <div className="hero-copy">
              <span className="eyebrow">✦ {t.heroBadge}</span>
              <h1>{t.heroTitle1}<br /><span>{t.heroTitle2}</span></h1>
              <p>{t.heroText}</p>
              <div className="hero-buttons">
                <button className="primary-button" onClick={() => document.getElementById("products")?.scrollIntoView()}>{t.explore} <span>←</span></button>
                <button className="secondary-button" onClick={() => go("contact")}>{t.contact}</button>
              </div>
              <div className="trust-line">{t.trust.map((item) => <span key={item}>✓ {item}</span>)}</div>
            </div>
            <div className="hero-visual">
              <div className="visual-ring ring-one" />
              <div className="visual-ring ring-two" />
              <div className="software-card ps"><span>Ps</span><b>Photoshop</b><small>Creative tools</small></div>
              <div className="software-card ai"><span>Ai</span><b>Illustrator</b><small>Production tools</small></div>
              <img src="/alburaihi-logo.png" alt="" />
            </div>
          </section>

          <section className="products-section" id="products">
            <div className="section-heading">
              <div><span className="section-kicker">{t.storeBadge}</span><h2>{t.productsTitle}</h2><p>{t.productsText}</p></div>
              <div className="filters">
                {Object.entries(t.filters).map(([key, label]) => <button key={key} className={filter === key ? "active" : ""} onClick={() => setFilter(key)}>{label}</button>)}
              </div>
            </div>
            <div className="product-grid">
              {filtered.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className={`product-art ${product.tone}`}>
                    <span className="product-code">{product.code}</span>
                    <span className="product-program">{t.program[product.program]}</span>
                    <i className="orbit one" /><i className="orbit two" />
                  </div>
                  <div className="product-content">
                    <div className="product-meta"><span>{t.program[product.program]}</span><strong>{money(product.price)}</strong></div>
                    <h3>{lang === "ar" ? product.name : product.nameEn}</h3>
                    <p>{lang === "ar" ? product.description : product.descriptionEn}</p>
                    <div className="product-actions">
                      <button className="details-button" onClick={() => setSelected(product)}>{t.details}</button>
                      <button className="add-button" onClick={() => add(product)}>{t.add}</button>
                      <button className="buy-button" onClick={() => add(product, true)}>{t.buy}</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="why" id="why">
            <div className="centered-heading"><span className="section-kicker">{t.whyBadge}</span><h2>{t.whyTitle}</h2><p>{t.whyText}</p></div>
            <div className="feature-grid">
              {t.features.map(([title, text], index) => <article key={title}><span className="feature-icon">{"✓◇↻"[index]}</span><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </section>
        </>
      )}

      {view === "cart" && (
        <section className="page-shell">
          <div className="page-title"><span className="section-kicker">{t.cart}</span><h1>{t.cartTitle}</h1></div>
          {!cartItems.length ? (
            <div className="empty-state"><span>🛒</span><h2>{t.cartEmpty}</h2><p>{t.cartEmptyText}</p><button className="primary-button" onClick={() => go("store")}>{t.continueShopping}</button></div>
          ) : (
            <div className="cart-layout">
              <div className="cart-list">
                {cartItems.map(({ product, qty }) => (
                  <article className="cart-item" key={product.id}>
                    <div className={`mini-cover ${product.tone}`}>{product.code}</div>
                    <div className="cart-name"><h3>{lang === "ar" ? product.name : product.nameEn}</h3><span>{t.program[product.program]}</span></div>
                    <strong>{money(product.price)}</strong>
                    <div className="quantity"><button onClick={() => changeQty(product.id, -1)}>−</button><span>{qty}</span><button onClick={() => changeQty(product.id, 1)}>+</button></div>
                    <button className="remove" onClick={() => setCart((c) => { const n = { ...c }; delete n[product.id]; return n; })}>{t.remove}</button>
                  </article>
                ))}
              </div>
              <aside className="order-total"><h2>{t.summary}</h2><div><span>{t.product}</span><span>{cartCount}</span></div><div className="grand-total"><span>{t.total}</span><strong>{money(total)}</strong></div><button className="primary-button full" onClick={() => go("checkout")}>{t.checkout}</button><button className="text-button" onClick={() => go("store")}>{t.continueShopping}</button></aside>
            </div>
          )}
        </section>
      )}

      {view === "checkout" && (
        <section className="page-shell checkout-page">
          <div className="page-title"><span className="section-kicker">{t.checkout}</span><h1>{t.checkoutTitle}</h1><p>{t.checkoutText}</p></div>
          {!cartItems.length ? <div className="empty-state"><h2>{t.cartEmpty}</h2><button className="primary-button" onClick={() => go("store")}>{t.continueShopping}</button></div> : (
            <form className="checkout-layout" onSubmit={submitOrder}>
              <div className="checkout-main">
                <section className="form-card"><h2>1. {t.payment}</h2><div className="payment-methods">
                  {Object.entries(t.methods).map(([key, label]) => <button type="button" key={key} className={payment === key ? "active" : ""} onClick={() => setPayment(key)}><span>{key === "karimi" ? "K" : key === "jeeb" ? "J" : "VISA"}</span>{label}</button>)}
                </div>
                {payment && <div className="payment-details">
                  <b>{t.methods[payment as keyof typeof t.methods]}</b>
                  {payment === "karimi" && <div className="account-box"><span>{t.dollarAccount}</span><strong dir="ltr">{PAYMENT_ACCOUNTS.karimi}</strong></div>}
                  {payment === "jeeb" && <div className="account-box"><span>{t.accountNumber}</span><strong dir="ltr">{PAYMENT_ACCOUNTS.jeeb}</strong></div>}
                  {payment === "visa" ? <div className="coming-soon">{t.comingSoon}</div> : <><p>{t.paymentPlaceholder}</p><span>{t.paymentNotice}</span></>}
                </div>}</section>
                <section className="form-card"><h2>2. {lang === "ar" ? "بيانات العميل" : "Customer details"}</h2><div className="form-grid">
                  <label>{t.fields.name}<input name="name" required /></label>
                  <label>{t.fields.phone}<input name="phone" inputMode="tel" required /></label>
                  <label>{t.fields.email}<input name="email" type="email" required /></label>
                  <label>{t.fields.location}<input name="location" required /></label>
                  <label>{t.fields.transaction}<input name="transaction" /></label>
                  <label className="file-label">{t.fields.receipt}<input name="receipt" type="file" accept="image/*" onChange={(e) => setReceipt(e.target.files?.[0]?.name || "")} /><span>{receipt ? `${t.receiptSelected}: ${receipt}` : t.chooseFile}</span></label>
                  <label className="wide">{t.fields.notes}<textarea name="notes" rows={4} /></label>
                </div></section>
                {formError && <p className="form-error">{formError}</p>}
              </div>
              <aside className="order-total checkout-summary"><h2>{t.summary}</h2>{cartItems.map(({ product, qty }) => <div className="summary-line" key={product.id}><span>{lang === "ar" ? product.name : product.nameEn} × {qty}</span><b>{money(product.price * qty)}</b></div>)}<div className="grand-total"><span>{t.total}</span><strong>{money(total)}</strong></div><button className="primary-button full" type="submit">{t.submit}</button></aside>
            </form>
          )}
        </section>
      )}

      {view === "success" && order && (
        <section className="page-shell success-page">
          <div className="success-mark">✓</div><h1>{t.successTitle}</h1><p>{t.successText}</p>
          <div className="success-summary"><h2>{t.summary}</h2>{order.items.map(({ product, qty }) => <div key={product.id}><span>{lang === "ar" ? product.name : product.nameEn} × {qty}</span><b>{money(product.price * qty)}</b></div>)}<div><span>{t.paymentMethod}</span><b>{order.payment}</b></div><div className="grand-total"><span>{t.total}</span><strong>{money(order.total)}</strong></div></div>
          {WHATSAPP_NUMBER ? <a className="whatsapp-action" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noreferrer">{t.whatsapp}</a> : <button className="whatsapp-action disabled" disabled>{t.whatsappPending}</button>}
          <button className="text-button" onClick={() => go("store")}>{t.home}</button>
        </section>
      )}

      {view === "contact" && (
        <section className="page-shell contact-page">
          <div className="page-title"><span className="section-kicker">{t.contact}</span><h1>{t.contactTitle}</h1><p>{t.contactText}</p></div>
          <div className="contact-grid">
            <a className="contact-card whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><span>WA</span><h2>WhatsApp</h2><p dir="ltr">+967 770 409 696</p></a>
            <a className="contact-card facebook" href={SOCIAL.facebook} target="_blank" rel="noreferrer"><span>f</span><h2>Facebook</h2><p>borihy.fb</p></a>
            <a className="contact-card instagram" href={SOCIAL.instagram} target="_blank" rel="noreferrer"><span>◎</span><h2>Instagram</h2><p>borihy.insta</p></a>
          </div>
        </section>
      )}

      <footer>
        <div className="footer-grid">
          <div className="footer-brand"><img src="/alburaihi-logo.png" alt={BRAND} /><p>{t.footerText}</p><div className="social-row">
            {SOCIAL.facebook ? <a href={SOCIAL.facebook} target="_blank" rel="noreferrer">Facebook</a> : <span>Facebook · {t.pending}</span>}
            {SOCIAL.instagram ? <a href={SOCIAL.instagram} target="_blank" rel="noreferrer">Instagram</a> : <span>Instagram · {t.pending}</span>}
          </div></div>
          <div><h4>{t.supported}</h4><button onClick={() => { go("store"); setFilter("photoshop"); }}>Adobe Photoshop</button><button onClick={() => { go("store"); setFilter("illustrator"); }}>Adobe Illustrator</button></div>
          <div><h4>{t.service}</h4><button onClick={() => go("contact")}>{t.contact}</button><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" dir="ltr">WhatsApp: 770 409 696</a></div>
          <div><h4>{t.info}</h4><span>{lang === "ar" ? "سياسة الخصوصية" : "Privacy policy"}</span><span>{lang === "ar" ? "شروط الاستخدام" : "Terms of use"}</span></div>
        </div>
        <div className="copyright">{t.rights}</div>
      </footer>

      <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><span>WA</span><small dir="ltr">770 409 696</small></a>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="product-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}>×</button><div className={`modal-cover ${selected.tone}`}><span>{selected.code}</span></div><div><span className="section-kicker">{t.program[selected.program]}</span><h2>{lang === "ar" ? selected.name : selected.nameEn}</h2><p>{lang === "ar" ? selected.description : selected.descriptionEn}</p><strong>{money(selected.price)}</strong><div className="modal-actions"><button className="add-button" onClick={() => { add(selected); setSelected(null); }}>{t.add}</button><button className="buy-button" onClick={() => add(selected, true)}>{t.buy}</button></div></div></div></div>}
      {toast && <div className="toast" role="status">✓ {toast}</div>}
    </main>
  );
}
