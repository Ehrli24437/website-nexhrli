import React, { useEffect, useMemo, useRef, useState } from "react";
import htm from "htm";
import { AnimatePresence, motion, useInView } from "framer-motion";
import * as THREE from "three";

const html = htm.bind(React.createElement);

const foodImages = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=260&h=260&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=260&h=260&fit=crop",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=260&h=260&fit=crop",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=260&h=260&fit=crop",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=260&h=260&fit=crop",
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=260&h=260&fit=crop",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=260&h=260&fit=crop",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=260&h=260&fit=crop"
];

const qrScanImage = "file:///C:/Users/EHRLI%20RICCH/Desktop/WhatsApp%20Image%202026-05-02%20at%206.57.01%20PM.jpeg";

const copy = {
  en: {
    navExperience: "Experience",
    navFeatures: "Features",
    navPricing: "Pricing",
    navContact: "Contact",
    book: "Book A Demo",
    heroLabel: "LUXURY HOTELS · RESTAURANTS · AR MENUS",
    heroWords: ["The", "Future", "of", "Fine", "Dining."],
    sub: "Your Menu. But Alive.",
    body: "The AR dining experience built for luxury restaurants and hotels that want guests to see, feel and share the menu before they order.",
    see: "See The Experience",
    trustLine: "Built for forward-thinking restaurants, hotels and hospitality groups",
    strip: "DISHES THAT COME ALIVE",
    opportunity: "THE TABLE IS WAITING",
    opportunityTitle: "Turn every menu into a moment guests remember.",
    opportunityBody: "Your guests already arrive ready to share. Nexhrli gives them something cinematic to open, explore and talk about before the first plate reaches the table.",
    experience: "THE EXPERIENCE",
    seeBelieve: "See It To Believe It",
    point: "Point. Tap. Watch your dish appear on the table in 3D.",
    difference: "THE DIFFERENCE",
    diffTitle: "The Difference Is Everything",
    diffBody: "This is what your competitors offer. This is what Nexhrli delivers.",
    reach: "GLOBAL REACH",
    reachTitle: "One Platform. Every Table. Everywhere.",
    reachBody: "Designed for luxury hospitality everywhere.",
    numbers: "BY THE NUMBERS",
    numbersTitle: "The Numbers Don't Lie",
    features: "FEATURES",
    featuresTitle: "Everything a world-class restaurant deserves.",
    pricing: "PRICING",
    pricingTitle: "Simple. Transparent. Premium.",
    pricingBody: "Every plan is tailored to your restaurant. Your exact price is confirmed at your free demo.",
    monthly: "Monthly",
    annual: "Annual",
    started: "Get Started",
    popular: "Most Popular",
    quote: "Get Your Custom Quote",
    contact: "CONTACT",
    contactTitle: "The Future of Fine Dining.",
    contactBody: "Serving luxury hospitality globally.",
    request: "Request Your Demo",
    modalTitle: "Book Your Free Demo",
    modalSub: "Fill in your details and we will contact you within 24 hours",
    success: "Thank you. The Nexhrli team will contact you within 24 hours.",
    modalSuccess: "Thank you. The Nexhrli team will contact you within 24 hours on WhatsApp or Email.",
    footer: "Bringing the future of dining to the world. One restaurant at a time.",
    copyright: "© 2026 Nexhrli. All rights reserved. Serving the World."
  },
  fr: {
    navExperience: "Experience",
    navFeatures: "Fonctions",
    navPricing: "Tarifs",
    navContact: "Contact",
    book: "Réserver une Démo",
    heroLabel: "HOTELS DE LUXE · RESTAURANTS · MENUS AR",
    heroWords: ["L'Avenir", "de", "la", "Gastronomie"],
    sub: "Votre Menu. Mais Vivant.",
    body: "L'experience de restauration AR concue pour les restaurants et hotels de luxe qui veulent que les clients voient, ressentent et partagent le menu avant de commander.",
    see: "Voir l'Expérience",
    trustLine: "Concu pour les restaurants, hotels et groupes hoteliers visionnaires",
    strip: "DES PLATS QUI PRENNENT VIE",
    opportunity: "LA TABLE ATTEND",
    opportunityTitle: "Transformez chaque menu en moment memorable.",
    opportunityBody: "Vos clients arrivent deja prets a partager. Nexhrli leur donne quelque chose de cinematographique a ouvrir, explorer et raconter avant meme le premier plat.",
    experience: "L'EXPERIENCE",
    seeBelieve: "Voir Pour Croire",
    point: "Pointez. Touchez. Regardez votre plat apparaitre sur la table en 3D.",
    difference: "LA DIFFERENCE",
    diffTitle: "La Différence Est Tout",
    diffBody: "Voici ce que proposent vos concurrents. Voici ce que Nexhrli livre.",
    reach: "PORTEE MONDIALE",
    reachTitle: "Une Plateforme. Chaque Table. Partout.",
    reachBody: "Concu pour l'hotellerie de luxe partout.",
    numbers: "LES CHIFFRES",
    numbersTitle: "Les Chiffres Ne Mentent Pas",
    features: "FONCTIONS",
    featuresTitle: "Tout ce qu'un restaurant d'exception merite.",
    pricing: "TARIFS",
    pricingTitle: "Simple. Transparent. Premium.",
    pricingBody: "Chaque plan est adapte a votre restaurant. Votre prix exact est confirme lors de votre demo gratuite.",
    monthly: "Mensuel",
    annual: "Annuel",
    started: "Commencer",
    popular: "Plus Populaire",
    quote: "Obtenir Votre Devis",
    contact: "CONTACT",
    contactTitle: "L'Avenir de la Gastronomie.",
    contactBody: "Au service de l'hotellerie de luxe mondiale.",
    request: "Demander votre Démo",
    modalTitle: "Réservez Votre Démo Gratuite",
    modalSub: "Remplissez vos informations et nous vous contacterons sous 24 heures",
    success: "Merci. L'equipe Nexhrli vous contactera sous 24 heures.",
    modalSuccess: "Merci. L'equipe Nexhrli vous contactera sous 24 heures par WhatsApp ou Email.",
    footer: "Apporter l'avenir de la restauration au monde. Un restaurant a la fois.",
    copyright: "© 2026 Nexhrli. Tous droits reserves. Au service du monde."
  }
};

copy.es = {
  ...copy.en,
  navExperience: "Experiencia",
  navFeatures: "Funciones",
  navPricing: "Precios",
  navContact: "Contacto",
  book: "Reservar Demo",
  heroLabel: "HOTELES DE LUJO · RESTAURANTES · MENUS AR",
  heroWords: ["El", "Futuro", "de", "la", "Alta", "Cocina."],
  sub: "Tu Menu. Pero Vivo.",
  body: "La experiencia de dining AR para restaurantes y hoteles de lujo que quieren que sus clientes vean, sientan y compartan el menu antes de ordenar.",
  see: "Ver La Experiencia",
  trustLine: "Creado para restaurantes, hoteles y grupos de hospitalidad visionarios",
  strip: "PLATOS QUE COBRAN VIDA",
  opportunity: "LA MESA ESTA LISTA",
  opportunityTitle: "Convierte cada menu en un momento memorable.",
  experience: "LA EXPERIENCIA",
  seeBelieve: "Ver Es Creer",
  point: "Apunta. Toca. Mira tu plato aparecer en la mesa en 3D.",
  difference: "LA DIFERENCIA",
  diffTitle: "La Diferencia Lo Es Todo",
  reach: "ALCANCE GLOBAL",
  reachTitle: "Una Plataforma. Cada Mesa. En Todas Partes.",
  reachBody: "Disenado para hospitalidad de lujo en todo el mundo.",
  numbers: "EN NUMEROS",
  features: "FUNCIONES",
  pricing: "PRECIOS",
  contactTitle: "El Futuro de la Alta Cocina.",
  contactBody: "Sirviendo a la hospitalidad de lujo global.",
  request: "Solicitar Tu Demo",
  modalTitle: "Reserva Tu Demo Gratis",
  modalSub: "Completa tus datos y te contactaremos en 24 horas",
  modalSuccess: "Gracias. El equipo Nexhrli te contactara en 24 horas por WhatsApp o Email.",
  copyright: "© 2026 Nexhrli. Todos los derechos reservados. Sirviendo al mundo."
};

copy.zh = {
  ...copy.en,
  navExperience: "体验",
  navFeatures: "功能",
  navPricing: "价格",
  navContact: "联系",
  book: "预约演示",
  heroLabel: "奢华酒店 · 高端餐厅 · AR菜单",
  heroWords: ["高端", "餐饮", "的", "未来"],
  sub: "你的菜单，活起来。",
  body: "为高端餐厅和奢华酒店打造的 AR 餐饮体验，让客人在点餐前就能看见、感受并分享每一道菜。",
  see: "查看体验",
  trustLine: "为有远见的餐厅、酒店和 hospitality 团队打造",
  strip: "会动的菜品体验",
  opportunity: "餐桌正在等待",
  opportunityTitle: "把每一份菜单变成客人记住的瞬间。",
  opportunityBody: "客人已经准备好分享。Nexhrli 让他们在第一道菜上桌前，就能打开、探索并谈论一场电影感体验。",
  experience: "体验",
  seeBelieve: "亲眼看见才会相信",
  point: "扫描。点击。看见菜品以 3D 形式出现在餐桌上。",
  difference: "差异",
  diffTitle: "差异就是一切",
  diffBody: "这是竞争对手提供的体验。这是 Nexhrli 带来的体验。",
  reach: "全球覆盖",
  reachTitle: "一个平台。每一张桌子。每一个市场。",
  reachBody: "为全球奢华餐饮空间设计。",
  numbers: "数据表现",
  numbersTitle: "数字不会说谎",
  features: "功能",
  featuresTitle: "世界级餐厅应有的一切。",
  pricing: "价格",
  pricingTitle: "简单。透明。高端。",
  contactTitle: "高端餐饮的未来。",
  contactBody: "服务全球奢华 hospitality。",
  request: "申请演示",
  modalTitle: "预约免费演示",
  modalSub: "填写信息，我们会在24小时内联系你",
  success: "谢谢。Nexhrli 团队会在24小时内联系你。",
  modalSuccess: "谢谢。Nexhrli 团队会在24小时内通过 WhatsApp 或 Email 联系你。",
  footer: "把餐饮的未来带向世界，一家餐厅一次。",
  copyright: "© 2026 Nexhrli. 版权所有。服务全球。"
};

const section = {
  hidden: { opacity: 0, y: 42 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, ease: "easeOut" } }
};

function stored(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function useMousePosition() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  useEffect(() => {
    const onMove = (event) => setPos({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return pos;
}

function SectionHeading({ label, title, children }) {
  return html`<${motion.div}
    className="section-heading"
    variants=${section}
    initial="hidden"
    whileInView="show"
    viewport=${{ once: true, amount: 0.35 }}
  >
    <${AnimatedLabel} text=${label} />
    <h2>${title}</h2>
    ${children && html`<p className="section-copy">${children}</p>`}
  <//>`;
}

function LogoMark({ full = false }) {
  const letters = "NEXHRLI".split("");
  return html`<span className=${`brand-logo ${full ? "full" : ""}`} aria-label="NEXHRLI">
    <span className="logo-symbol"><b>N</b><i></i><i></i><i></i></span>
    <${motion.span}
      className="logo-word"
      variants=${{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
      initial="hidden"
      animate="show"
    >
      ${letters.map((letter, index) => html`<${motion.span} key=${`${letter}-${index}`} variants=${{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>${letter}<//>`)}
    <//>
    ${full && html`<small>EXPERIENCE IN YOUR SPACE</small>`}
  </span>`;
}

function DemoModal({ open, onClose, t }) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    setSent(false);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return html`<${AnimatePresence}>
    ${open &&
    html`<${motion.div}
      className="demo-modal-overlay"
      initial=${{ opacity: 0 }}
      animate=${{ opacity: 1 }}
      exit=${{ opacity: 0 }}
    transition=${{ duration: 0.3, ease: "easeOut" }}
    onMouseDown=${onClose}
    >
      <${motion.div}
        className="demo-modal"
        role="dialog"
        aria-modal="true"
        aria-label=${t.modalTitle}
        initial=${{ opacity: 0, scale: 0.9 }}
        animate=${{ opacity: 1, scale: 1 }}
        exit=${{ opacity: 0, scale: 0.9 }}
        transition=${{ duration: 0.3, ease: "easeOut" }}
        onMouseDown=${(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" aria-label="Close demo form" onClick=${onClose}>×</button>
        ${sent
          ? html`<div className="modal-success">
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <${motion.path}
                  d="M18 42 L33 57 L63 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial=${{ pathLength: 0 }}
                  animate=${{ pathLength: 1 }}
                  transition=${{ duration: 0.65, ease: "easeOut" }}
                />
              </svg>
              <${motion.p} initial=${{ opacity: 0, y: 12 }} animate=${{ opacity: 1, y: 0 }} transition=${{ delay: 0.18 }}>${t.modalSuccess}<//>
            </div>`
          : html`<${React.Fragment}>
              <h2>${t.modalTitle}</h2>
              <p>${t.modalSub}</p>
              <form className="modal-form" onSubmit=${(event) => { event.preventDefault(); setSent(true); }}>
                ${["Restaurant or Hotel Name", "Your Full Name", "Phone Number", "Email Address"].map((label) => html`<label key=${label}>${label}<input required=${true} /></label>`)}
                <label>Country<select><option>United Kingdom</option><option>United States</option><option>France</option><option>Spain</option><option>China</option><option>United Arab Emirates</option><option>Saudi Arabia</option><option>Nigeria</option><option>Kenya</option></select></label>
                <label>Which plan<select><option>Premium</option><option>Aurora</option><option>Aurora Pro</option><option>Not sure yet</option></select></label>
                <label>Message<textarea rows="4"></textarea></label>
                <button className="primary-btn" type="submit">${t.request}</button>
              </form>
            <//>`}
      <//>
    <//>`}
  <//>`;
}

function AnimatedLabel({ text }) {
  return html`<${motion.p}
    className="label animated-label"
    initial="hidden"
    whileInView="show"
    viewport=${{ once: true, amount: 0.8 }}
    variants=${{ hidden: {}, show: { transition: { staggerChildren: 0.03 } } }}
  >
    ${text.split("").map((letter, index) => html`<${motion.span}
      key=${`${letter}-${index}`}
      variants=${{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
    >${letter === " " ? "\u00a0" : letter}<//>`)}
  <//>`;
}

function Nav({ t, language, setLanguage, theme, setTheme, onBookDemo }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const languages = [
    ["en", "EN"],
    ["fr", "FR"],
    ["es", "ES"],
    ["zh", "中文"]
  ];
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["#experience", t.navExperience],
    ["#features", t.navFeatures],
    ["#pricing", t.navPricing],
    ["#contact", t.navContact]
  ];
  const navLinks = links.map(
    ([href, label]) => html`<a key=${href} href=${href} onClick=${() => setOpen(false)}>${label}</a>`
  );
  return html`<${motion.header}
    className=${`nav ${scrolled ? "scrolled" : ""}`}
    initial=${{ opacity: 0, y: -28 }}
    animate=${{ opacity: 1, y: 0 }}
    transition=${{ duration: 0.8, ease: "easeOut" }}
  >
    <a className="wordmark" href="#top"><${LogoMark} /></a>
    <nav className="desktop-links">${navLinks}</nav>
    <div className="nav-actions">
      <div className="language-group" aria-label="Choose language">
        ${languages.map(([code, label]) => html`<button key=${code} className=${language === code ? "active" : ""} onClick=${() => setLanguage(code)}>${label}</button>`)}
      </div>
      <button className="icon-button" aria-label="Toggle theme" onClick=${() => setTheme(theme === "dark" ? "light" : "dark")}>
        ${theme === "dark" ? "☀" : "☾"}
      </button>
      <button className="demo-button shimmer" type="button" onClick=${onBookDemo}>${t.book}</button>
      <button className="menu-button" aria-label="Open menu" onClick=${() => setOpen(true)}>
        <span></span><span></span>
      </button>
    </div>
    <${AnimatePresence}>
      ${open &&
      html`<${motion.div}
        className="mobile-menu"
        initial=${{ opacity: 0, x: "100%" }}
        animate=${{ opacity: 1, x: 0 }}
        exit=${{ opacity: 0, x: "100%" }}
        transition=${{ duration: 0.35, ease: "easeOut" }}
      >
        <button className="close-menu" onClick=${() => setOpen(false)}>×</button>
        ${navLinks}
        <div className="mobile-languages">${languages.map(([code, label]) => html`<button key=${code} className=${language === code ? "active" : ""} onClick=${() => setLanguage(code)}>${label}</button>`)}</div>
        <button className="demo-button" type="button" onClick=${() => { setOpen(false); onBookDemo(); }}>${t.book}</button>
      <//>`}
    <//>
  <//>`;
}

function FoodCard({ src, className, delay = 0 }) {
  return html`<${motion.div}
    className=${`burst-food ${className}`}
    initial=${{ opacity: 0, y: 46, scale: 0.9 }}
    animate=${{ opacity: 1, y: 0, scale: 1 }}
    transition=${{ duration: 0.7, delay, ease: "easeOut" }}
  >
    <img src=${src} alt="AR plated dish" loading="lazy" />
    <span className="corner tl"></span><span className="corner tr"></span>
    <span className="corner bl"></span><span className="corner br"></span>
    <span className="ar-pill"><i></i>AR LIVE</span>
  <//>`;
}

function PhoneHero() {
  return html`<div className="hero-visual">
    ${Array.from({ length: 15 }, (_, i) => html`<span key=${i} className=${`particle p${i + 1}`}></span>`)}
    <${motion.div}
      className="phone"
      initial=${{ opacity: 0, y: 80 }}
      animate=${{ opacity: 1, y: 0 }}
      transition=${{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
    >
      <div className="speaker"></div>
      <div className="phone-label">SOVEREIGN TABLE</div>
      <div className="phone-tabs"><span>Chef</span><span>Mains</span><span>AR</span></div>
      <div className="phone-card">
        <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200" alt="Luxury menu dish" loading="lazy" />
        <div><strong>Wagyu Tenderloin</strong><p>3D AR preview ready</p></div>
      </div>
      <div className="phone-card">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200" alt="Luxury menu dish" loading="lazy" />
        <div><strong>Golden Risotto</strong><p>Surface detected</p></div>
      </div>
    <//>
    <${FoodCard} className="food-one" delay=${0.95} src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=220&h=220&fit=crop" />
    <${FoodCard} className="food-two" delay=${1.1} src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=220&h=220&fit=crop" />
    <${FoodCard} className="food-three" delay=${1.25} src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=220&h=220&fit=crop" />
  </div>`;
}

function ThreeDish() {
  const mountRef = useRef(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.1, 4.8);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(220, 220);
    mount.appendChild(renderer.domElement);

    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.45, 0.14, 80),
      new THREE.MeshStandardMaterial({ color: 0xf8f0dc, roughness: 0.52, metalness: 0.08 })
    );
    const food = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.65, 0.18, 110, 14),
      new THREE.MeshStandardMaterial({ color: 0xc67b35, roughness: 0.38, metalness: 0.1 })
    );
    food.position.y = 0.34;
    const garnish = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.22, 1),
      new THREE.MeshStandardMaterial({ color: 0x5c8f3b, roughness: 0.45 })
    );
    garnish.position.set(0.15, 0.78, 0.05);
    scene.add(plate, food, garnish);
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const key = new THREE.PointLight(0xe8c97a, 4, 9);
    key.position.set(2, 3, 3);
    scene.add(key);
    let frame;
    const animate = () => {
      food.rotation.y += 0.012;
      garnish.rotation.x += 0.018;
      plate.rotation.y += 0.004;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);
  return html`<div className="three-dish" ref=${mountRef}></div>`;
}

function Hero({ t, onBookDemo }) {
  const words = t.heroWords;
  return html`<section className="hero section-line" id="top">
    <div className="hero-copy">
      <${motion.p} className="label" initial=${{ opacity: 0, y: 24 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.55, ease: "easeOut" }}>
        ${t.heroLabel}
      <//>
      <${motion.h1} variants=${stagger} initial="hidden" animate="show">
        ${words.map((word, index) => html`<${motion.span} key=${`${word}-${index}`} variants=${{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }} className=${index >= words.length - 1 ? "gold-word" : ""}>${word}<//>`)}
      <//>
      <${motion.p} className="hero-sub" initial=${{ opacity: 0, y: 18 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.65, delay: 0.8, ease: "easeOut" }}>${t.sub}<//>
      <${motion.p} className="hero-body" initial=${{ opacity: 0, y: 18 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.65, delay: 0.95, ease: "easeOut" }}>${t.body}<//>
      <${motion.div} className="button-row" initial=${{ opacity: 0, y: 18 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.65, delay: 1.1, ease: "easeOut" }}>
        <${motion.a} href="#experience" className="primary-btn" whileHover=${{ scale: 1.03 }} whileTap=${{ scale: 0.97 }}>${t.see}<//>
        <${motion.button} type="button" onClick=${onBookDemo} className="secondary-btn" whileHover=${{ scale: 1.03 }} whileTap=${{ scale: 0.97 }}>${t.book}<//>
      <//>
      <${motion.p} className="trust-line" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} transition=${{ delay: 1.28 }}>${t.trustLine}<//>
    </div>
    <${PhoneHero} />
  </section>`;
}

function FoodStrip({ t }) {
  const strip = [...foodImages, ...foodImages];
  return html`<section className="food-strip section-line">
    <p className="label">${t.strip}</p>
    <div className="strip-mask">
      <div className="strip-track">
        ${strip.map((src, index) => html`<div className="strip-item" key=${`${src}-${index}`}>
          <img src=${src} alt="Luxury dish" loading="lazy" />
          <span>View in AR ✦</span>
        </div>`)}
      </div>
    </div>
  </section>`;
}

function Opportunity({ t }) {
  const cards = [
    ["The First Impression", "Before your guest tastes anything, they feel the standard of your restaurant. Nexhrli makes that first touch unforgettable."],
    ["Every Dish Sells Harder", "Guests understand texture, scale and presentation instantly. The menu stops explaining and starts creating desire."],
    ["The Shareable Moment", "A dish that appears on the table in AR becomes the clip, the story and the reason another guest books."]
  ];
  return html`<section className="section problem section-line">
    <${SectionHeading} label=${t.opportunity} title=${t.opportunityTitle}>${t.opportunityBody}<//>
    <${motion.div} className="problem-grid" variants=${stagger} initial="hidden" whileInView="show" viewport=${{ once: true, amount: 0.25 }}>
      ${cards.map(([title, body]) => html`<${motion.article} className="problem-card" key=${title} variants=${section} whileHover=${{ y: -8 }}>
        <h3>${title}</h3><p>${body}</p>
      <//>`)}
    <//>
  </section>`;
}

function ParallaxQuote() {
  return html`<${motion.section}
    className="parallax-quote section-line"
    initial=${{ opacity: 0 }}
    whileInView=${{ opacity: 1 }}
    viewport=${{ once: true, amount: 0.35 }}
    transition=${{ duration: 0.8, ease: "easeOut" }}
  >
    <div className="parallax-image"></div>
    <div className="parallax-overlay"></div>
    <h2><span>Every dish deserves to be</span><strong>experienced — not just imagined.</strong></h2>
  <//>`;
}

function QRPattern({ className = "" }) {
  return html`<div className=${`qr-pattern ${className}`} aria-hidden="true">
    ${Array.from({ length: 49 }, (_, index) => html`<span key=${index}></span>`)}
  </div>`;
}

function InteractiveArDemo() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState(0);
  const tabs = [
    ["01", "Scan", "Point. Scan.", "Hold your phone over any QR code on the menu. The experience begins instantly — no app required."],
    ["02", "Tap", "Tap Any Dish.", "Browse the full AR menu. Every dish has a story. Tap to begin yours."],
    ["03", "Experience", "Watch It Come Alive.", "Rotate it. Explore every angle. Order with complete confidence."]
  ];

  useEffect(() => {
    if (active === 2) return undefined;
    const timer = window.setTimeout(() => setActive((current) => Math.min(current + 1, 2)), active === 0 ? 4000 : 3000);
    return () => window.clearTimeout(timer);
  }, [active]);

  const onMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt(((event.clientX - rect.left) / rect.width - 0.5) * 38);
  };

  return html`<div className="interactive-demo">
    <div className="demo-tabs">
      ${tabs.map(([num, label], index) => html`<button key=${num} className=${active === index ? "active" : ""} onClick=${() => setActive(index)}>${num} — ${label}</button>`)}
    </div>
    <${AnimatePresence} mode="wait">
      ${active === 0 &&
      html`<${motion.div} key="scan" className="demo-pane scan-pane" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} exit=${{ opacity: 0 }} transition=${{ duration: 0.35 }}>
        <div className="demo-visual menu-book-scene">
          <div className="menu-book">
            <${QRPattern} />
            <span className="qr-corner tl"></span><span className="qr-corner tr"></span><span className="qr-corner bl"></span><span className="qr-corner br"></span>
            <i className="qr-laser"></i>
            <small>SCAN FOR AR</small>
          </div>
        </div>
        <div className="demo-copy"><h3>${tabs[0][2]}</h3><p>${tabs[0][3]}</p></div>
      <//>`}
      ${active === 1 &&
      html`<${motion.div} key="tap" className="demo-pane tap-pane" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} exit=${{ opacity: 0 }} transition=${{ duration: 0.35 }}>
        <div className="demo-visual tap-phone-wrap">
          <div className="tap-phone">
            <div className="phone-tabs"><span>Chef</span><span>Pizza</span><span>AR</span></div>
            <div className="tap-card">
              <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=160&h=160&fit=crop" alt="Pizza dish" />
              <div><strong>Truffle Pepperoni</strong><p>Tap for AR preview</p></div>
            </div>
            <span className="tap-burst"></span>
            <span className="finger-cursor"></span>
          </div>
        </div>
        <div className="demo-copy"><h3>${tabs[1][2]}</h3><p>${tabs[1][3]}</p></div>
      <//>`}
      ${active === 2 &&
      html`<${motion.div} key="experience" className="demo-pane experience-pane" onMouseMove=${onMouseMove} initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} exit=${{ opacity: 0 }} transition=${{ duration: 0.35 }}>
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800" alt="" />
        <div className="experience-dim"></div>
        <span className="active-badge"><i></i> AR ACTIVE</span>
        <div className="ar-pizza-wrap">
          <span className="price-badge">$16.95<small>620 cal</small></span>
          <span className="pizza-halo"></span>
          <${motion.img}
            className="ar-pizza"
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=220&h=220&fit=crop"
            alt="AR pizza"
            initial=${{ scale: 0 }}
            animate=${{ scale: 1, rotateY: tilt }}
            transition=${{ type: "spring", stiffness: 180, damping: 12 }}
          />
          <span className="qr-corner tl"></span><span className="qr-corner tr"></span><span className="qr-corner bl"></span><span className="qr-corner br"></span>
          ${["🍅 Tomato Sauce", "🧀 Mozzarella", "🥩 Pepperoni", "🌿 Fresh Basil", "🫒 Black Olives"].map((badge, index) => html`<${motion.span} className=${`ingredient-badge b${index + 1}`} key=${badge} initial=${{ opacity: 0, y: 8 }} animate=${{ opacity: 1, y: 0 }} transition=${{ delay: 0.2 + index * 0.12 }}>${badge}<//>`)}
          <em>⟵ drag to rotate ⟶</em>
        </div>
        <div className="demo-copy experience-copy"><h3>${tabs[2][2]}</h3><p>${tabs[2][3]}</p></div>
      <//>`}
    <//>
    <div className="progress-dots">${tabs.map((tab, index) => html`<button key=${tab[0]} className=${active === index ? "active" : ""} onClick=${() => setActive(index)}></button>`)}</div>
  </div>`;
}

function Experience({ t }) {
  return html`<section className="section experience section-line" id="experience">
    <${SectionHeading} label=${t.experience} title=${t.seeBelieve}>${t.point}<//>
    <div className="experience-row">
    <${motion.div} className="ar-stage" initial=${{ opacity: 0, y: 40 }} whileInView=${{ opacity: 1, y: 0 }} viewport=${{ once: true }} transition=${{ duration: 0.8, ease: "easeOut" }}>
      <img className="table-bg" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=450&fit=crop" alt="Luxury restaurant table" loading="lazy" />
      <div className="stage-overlay"></div>
      <span className="live-badge"><i></i> LIVE AR PREVIEW</span>
      <div className="floating-food">
        <${ThreeDish} />
        <span className="scan-line"></span>
        <span className="corner tl"></span><span className="corner tr"></span>
        <span className="corner bl"></span><span className="corner br"></span>
      </div>
      <span className="dish-badge">Wagyu Tenderloin — $85</span>
      <div className="checkpoints"><span>✓ 3D Rendered</span><span>✓ Surface Detection</span><span>✓ No App Required</span></div>
    <//>
    <${InteractiveArDemo} />
    </div>
  </section>`;
}

function Comparison({ t }) {
  const [pos, setPos] = useState(50);
  const dragRef = useRef(null);
  useEffect(() => {
    const timer = window.setTimeout(() => setPos(25), 500);
    const timer2 = window.setTimeout(() => setPos(50), 1600);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(timer2);
    };
  }, []);
  const onMove = (event) => {
    if (!dragRef.current) return;
    const rect = dragRef.current.getBoundingClientRect();
    const x = "touches" in event ? event.touches[0].clientX : event.clientX;
    setPos(Math.min(88, Math.max(12, ((x - rect.left) / rect.width) * 100)));
  };
  return html`<section className="section difference section-line">
    <${SectionHeading} label=${t.difference} title=${t.diffTitle}>${t.diffBody}<//>
    <div className="comparison" ref=${dragRef} onMouseMove=${(e) => e.buttons === 1 && onMove(e)} onTouchMove=${onMove}>
      <div className="before-panel">
        <span>WITHOUT NEXHRLI</span>
        <div className="basic-menu-book">
          <i></i><i></i><i></i><i></i><i></i>
          <strong>MENU</strong>
          <${QRPattern} />
          <small>Scan for menu</small>
        </div>
      </div>
      <div className="after-panel" style=${{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <span>NEXHRLI AR MENU</span>
        <div className="lux-card"><img src=${foodImages[0]} alt="Nexhrli menu" /><strong>Golden Tasting Menu</strong><em>AR LIVE</em></div>
      </div>
      <button className="slider-handle" style=${{ left: `${pos}%` }} onMouseDown=${onMove} onTouchStart=${onMove}>↔</button>
    </div>
    <p className="drag-copy">← Drag to compare →</p>
  </section>`;
}

function GlobalReach({ t }) {
  const hubs = [
    ["London", 47, 31],
    ["Paris", 49, 35],
    ["Dubai", 61, 48],
    ["Riyadh", 59, 51],
    ["Singapore", 72, 65],
    ["New York", 25, 38],
    ["Cape Town", 51, 79]
  ];
  return html`<section className="section global section-line">
    <${SectionHeading} label=${t.reach} title=${t.reachTitle}>${t.reachBody}<//>
    <${motion.div} className="real-map" initial=${{ opacity: 0, y: 34 }} whileInView=${{ opacity: 1, y: 0 }} viewport=${{ once: true }} transition=${{ duration: 0.8 }}>
      <div className="earth-globe" aria-hidden="true"></div>
      <svg viewBox="0 0 1000 470" aria-label="Connected world map">
        <defs>
          <linearGradient id="mapGold" x1="0" x2="1"><stop offset="0%" stopColor="#6f5921" /><stop offset="100%" stopColor="#c9a84c" /></linearGradient>
        </defs>
        <path className="map-continent" d="M95 165 C135 95 215 105 265 138 C320 174 345 220 320 278 C292 344 210 340 162 307 C105 268 66 226 95 165Z" />
        <path className="map-continent" d="M383 92 C440 56 525 67 574 105 C614 136 620 194 584 230 C548 266 462 252 420 214 C374 173 337 124 383 92Z" />
        <path className="map-continent africa-shape" d="M493 224 C558 219 617 264 634 328 C650 393 601 444 548 427 C493 409 452 348 466 286 C472 260 478 239 493 224Z" />
        <path className="map-continent" d="M615 150 C700 110 842 137 905 211 C934 245 894 310 824 320 C746 331 645 282 616 223 C602 194 594 166 615 150Z" />
        <path className="map-continent" d="M807 338 C858 317 925 346 943 398 C900 434 829 424 802 382Z" />
        ${hubs.map(([name, x, y], index) => html`<${motion.path} key=${name} className="map-arc" d=${`M520 265 Q${(520 + x * 10) / 2} ${120 + index * 14} ${x * 10} ${y * 4.7}`} initial=${{ pathLength: 0 }} whileInView=${{ pathLength: 1 }} viewport=${{ once: true }} transition=${{ duration: 1.1, delay: index * 0.08 }} />`)}
      </svg>
      ${hubs.map(([name, x, y], index) => html`<${motion.button}
        key=${name}
        className="map-dot"
        style=${{ left: `${x}%`, top: `${y}%` }}
        initial=${{ scale: 0, opacity: 0 }}
        whileInView=${{ scale: 1, opacity: 1 }}
        viewport=${{ once: true }}
        transition=${{ delay: 0.2 + index * 0.08 }}
      ><span></span><strong>${name}</strong><//>`)}
    <//>
    <div className="region-grid">
      ${[
        ["Hotels", "One QR experience across rooms, restaurants, lounges and private dining."],
        ["Restaurants", "Every table becomes a premium sales surface."],
        ["Groups", "Manage multiple venues with one premium guest experience."],
        ["Global", "Any country. Any cuisine. Any language. We serve you."]
      ].map(([title, body]) => html`<article key=${title}><h3>${title}</h3><p>${body}</p></article>`)}
    </div>
  </section>`;
}

function Counter({ value, label }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const numeric = Number.parseInt(value, 10);
  const [count, setCount] = useState(value === "∞" ? "∞" : "0");
  useEffect(() => {
    if (!seen || value === "∞") return undefined;
    let start;
    let frame;
    const tick = (time) => {
      start ||= time;
      const progress = Math.min((time - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(String(Math.round(numeric * eased)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, numeric, value]);
  return html`<article className="counter" ref=${ref}>
    <strong>${count}${value.includes("%") ? "%" : value.includes("s") && count !== "∞" ? "s" : ""}</strong>
    <p>${label}</p><span></span>
  </article>`;
}

function Stats({ t }) {
  return html`<section className="section stats section-line">
    <${SectionHeading} label=${t.numbers} title=${t.numbersTitle} />
    <div className="counter-grid">
      <${Counter} value="15%" label="Average order value increase with visual menus" />
      <${Counter} value="3s" label="Time to launch full AR experience from any phone" />
      <${Counter} value="4" label="Languages built in — English French Arabic Spanish" />
      <${Counter} value="∞" label="Menu updates go live instantly. No reprinting. Ever." />
    </div>
    <p className="stats-note">Visual menus increase order value by up to 15% on average — and your guests notice the difference from the moment they sit down.</p>
  </section>`;
}

function Features({ t }) {
  const features = [
    ["◈", "AR Food Visualization", "Guests see every dish in photorealistic 3D on their actual table before ordering."],
    ["⬡", "Zero App Download", "Scan a QR code. The full AR menu launches instantly in their browser. No friction."],
    ["↻", "Real-Time Menu Updates", "Change a price or mark a dish sold out in seconds. Live for every guest instantly."],
    ["◎", "Global Guest Languages", "English, French, Arabic and Spanish built in. Every guest feels at home."],
    ["◉", "Discount Mini Games", "After guests view their bill, they can tap into a timed mini game. Stop the countdown at the target moment to unlock rewards like 10% off."],
    ["⬜", "Table QR Management", "Every table gets its own QR. Track scans, views and AR launches per table."],
    ["◆", "Ingredient Transparency", "Full ingredients, allergens and calories on every dish. Modern diners demand it."],
    ["✦", "AR Chef Animation", "Watch a charming AR chef prepare your dish tableside. Coming soon."]
  ];
  return html`<section className="section features section-line" id="features">
    <${SectionHeading} label=${t.features} title=${t.featuresTitle} />
    <${motion.div} className="feature-grid" variants=${stagger} initial="hidden" whileInView="show" viewport=${{ once: true, amount: 0.15 }}>
      ${features.map(([icon, title, body], index) => html`<${motion.article} className="feature-card" key=${title} variants=${section} whileHover=${{ y: -6 }}>
        <span>${icon}</span><h3>${title}</h3><p>${body}</p>${(title === "Discount Mini Games" || title === "AR Chef Animation") && html`<em>COMING SOON</em>`}
      <//>`)}
    <//>
  </section>`;
}

function ArMomentStrip() {
  const cards = [
    ["scan", "Scan", "Any table. Any device. Instant."],
    ["food", "Visualize", "See every dish before you order."],
    ["discount", "Earn", "Complete the AR experience. Unlock your reward."],
    ["share", "Share", "Your guests become your marketing."]
  ];
  return html`<section className="ar-moment-strip section-line" aria-label="AR dining moments">
    <div className="moment-track">
      ${cards.map(([type, title, body]) => html`<${motion.article} className=${`moment-card ${type}`} key=${type} whileHover=${{ y: -10 }}>
        <div className="moment-visual">
          ${type === "scan" && html`<div className="mini-scan"><${QRPattern} /><i></i></div>`}
          ${type === "food" && html`<div className="mini-pizza"><img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=180&h=180&fit=crop" alt="Pizza AR" /><span>Tomato</span><span>Basil</span></div>`}
          ${type === "discount" && html`<div className="mini-discount"><strong>5%</strong><div><span></span></div><em>COMING SOON</em></div>`}
          ${type === "share" && html`<div className="mini-share"><div><img src=${foodImages[1]} alt="Shared AR dish" /></div><i></i><i></i><i></i></div>`}
        </div>
        <h3>${title}</h3><p>${body}</p>
      <//>`)}
    </div>
  </section>`;
}

function Pricing({ t }) {
  const [annual, setAnnual] = useState(false);
  const plans = [
    {
      name: "Premium",
      setup: "$899 — $1,999",
      price: annual ? "$1,490 — $2,200" : "$149 — $220",
      period: annual ? "/year" : "/month",
      audience: "High-end restaurants",
      features: [
        "Premium digital menu design",
        "Table QR codes for every dining area",
        "Real-time price and availability updates",
        "Dish photos, descriptions and ingredient details",
        "Allergen and calorie information fields",
        "English, French, Spanish and Chinese language support",
        "Basic scan and dish-view analytics",
        "Staff onboarding plus QR print files"
      ]
    },
    {
      name: "Aurora",
      setup: "$1,499 — $2,999",
      price: annual ? "$2,990 — $4,440" : "$299 — $444",
      period: annual ? "/year" : "/month",
      audience: "Luxury restaurants and boutique hotels",
      features: [
        "Everything in Premium",
        "AR previews for signature dishes",
        "Branded menu interface matched to your restaurant",
        "Table-level QR scan tracking",
        "Priority launch support",
        "Multi-language guest switching",
        "Seasonal menu and tasting-menu campaigns",
        "Performance insights for top dishes",
        "Boutique hotel and room-service menu setup",
        "Discount Mini Games access when released",
        "Priority support for live updates"
      ]
    },
    {
      name: "Aurora Pro",
      setup: "$2,499 — $3,999",
      price: annual ? "$4,990 — $7,110" : "$499 — $711",
      period: annual ? "/year" : "/month",
      audience: "5-star hotels and flagship fine dining",
      features: [
        "Everything in Aurora",
        "Flagship AR dish collection",
        "Multi-venue and hotel group rollout",
        "Dedicated launch manager",
        "Advanced analytics for tables and menus",
        "Custom QR materials for suites, bars and lounges",
        "White-glove onboarding and staff training",
        "VIP menu flows for private dining",
        "Early access to AR Chef Animation",
        "Early access to Discount Mini Games",
        "Custom integrations planning",
        "Quarterly menu experience reviews",
        "Priority creative support",
        "Fastest support response tier"
      ]
    }
  ];
  return html`<section className="section pricing section-line" id="pricing">
    <${SectionHeading} label=${t.pricing} title=${t.pricingTitle}>${t.pricingBody}<//>
    <div className="billing-toggle">
      <button className=${!annual ? "active" : ""} onClick=${() => setAnnual(false)}>${t.monthly}</button>
      <button className=${annual ? "active" : ""} onClick=${() => setAnnual(true)}>${t.annual}</button>
    </div>
    <div className="pricing-grid">
      ${plans.map(({ name, setup, price, period, audience, features }, index) => html`<${motion.article} className=${`price-card ${index === 1 ? "featured" : ""}`} key=${name} initial=${{ opacity: 0, y: 36 }} whileInView=${{ opacity: 1, y: 0 }} viewport=${{ once: true }} transition=${{ delay: index * 0.12 }}>
        ${index === 1 && html`<span className="popular">${t.popular}</span>`}
        <h3>${name}</h3><p className="setup">Setup: ${setup}</p>
        <${motion.strong} key=${price} initial=${{ rotateX: -80, opacity: 0 }} animate=${{ rotateX: 0, opacity: 1 }} transition=${{ duration: 0.35, ease: "easeOut" }}>${price}<//><small>${period}</small><p>${audience}</p>
        <ul>${features.map((feature) => html`<li key=${feature}>✓ ${feature}</li>`)}</ul>
        <a className=${index === 1 ? "primary-btn" : "secondary-btn"} href="#contact">${t.started}</a>
      <//>`)}
    </div>
    <p className="reassurance">All plans include a 14-day free demo · Setup covers onboarding, training and printed QR materials · Local currency billing available for supported markets</p>
    <a className="quote-link" href="#contact">${t.quote} →</a>
  </section>`;
}

function Trust({ t, onBookDemo }) {
  return html`<section className="section trust section-line">
    <div className="black-cta"><p>The restaurants that move first will be the ones guests remember.</p><button className="primary-btn shimmer" type="button" onClick=${onBookDemo}>Book Your Demo →</button></div>
  </section>`;
}

function Contact({ t }) {
  const [sent, setSent] = useState(false);
  return html`<section className="section contact section-line" id="contact">
    <div className="contact-info">
      <${LogoMark} full=${true} />
      <h3>${t.contactTitle}</h3><p>${t.contactBody}</p>
      <p><a href="mailto:nexhrli@gmail.com">nexhrli@gmail.com</a><br /><a href="tel:+233591342837">+233 591342837</a><br /><a href="https://wa.me/233591342837" target="_blank" rel="noreferrer">WhatsApp Nexhrli</a><br />We respond within 24 hours</p>
      <div className="socials"><a href="https://wa.me/233591342837" target="_blank" rel="noreferrer">WhatsApp</a><a href="#top">LinkedIn</a><a href="#top">Instagram</a><a href="#top">Twitter</a></div>
    </div>
    <form className="contact-form" onSubmit=${(event) => { event.preventDefault(); setSent(true); }}>
      ${["Restaurant or Hotel Name", "Your Full Name", "Phone Number", "Email Address"].map((label) => html`<label key=${label}>${label}<input required=${true} /></label>`)}
      <label>Country<select><option>United Kingdom</option><option>United States</option><option>France</option><option>Spain</option><option>China</option><option>United Arab Emirates</option><option>Saudi Arabia</option><option>Nigeria</option><option>Kenya</option></select></label>
      <label>Which plan<select><option>Premium</option><option>Aurora</option><option>Aurora Pro</option><option>Not sure</option></select></label>
      <label>Tell us about your restaurant<textarea rows="4"></textarea></label>
      <button className="primary-btn" type="submit">${t.request}</button>
      ${sent && html`<${motion.p} className="success" initial=${{ opacity: 0, y: 12 }} animate=${{ opacity: 1, y: 0 }}>✓ ${t.success}<//>`}
    </form>
  </section>`;
}

function Footer({ t }) {
  return html`<footer className="footer">
    <div><strong><${LogoMark} /></strong><nav><a href="#experience">Experience</a><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a></nav></div>
    <p>${t.footer}</p><small>${t.copyright}</small>
  </footer>`;
}

export default function App() {
  const [language, setLanguage] = useState(() => stored("nexhrli-language", "en"));
  const [theme, setTheme] = useState(() => stored("nexhrli-theme", "dark"));
  const [demoOpen, setDemoOpen] = useState(false);
  const t = useMemo(() => copy[language] || copy.en, [language]);
  const mouse = useMousePosition();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("nexhrli-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("nexhrli-language", language);
  }, [language]);

  return html`<div className="site-shell">
    <${motion.div} className="page-fade" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} transition=${{ duration: 0.5 }}>
      <div className="cursor-dot" style=${{ transform: `translate3d(${mouse.x}px, ${mouse.y}px, 0)` }}></div>
      <${Nav} t=${t} language=${language} setLanguage=${setLanguage} theme=${theme} setTheme=${setTheme} onBookDemo=${() => setDemoOpen(true)} />
      <${Hero} t=${t} onBookDemo=${() => setDemoOpen(true)} />
      <${FoodStrip} t=${t} />
      <${Opportunity} t=${t} />
      <${ParallaxQuote} />
      <${Experience} t=${t} />
      <${Comparison} t=${t} />
      <${GlobalReach} t=${t} />
      <${Stats} t=${t} />
      <${Features} t=${t} />
      <${ArMomentStrip} />
      <${Pricing} t=${t} />
      <${Trust} t=${t} onBookDemo=${() => setDemoOpen(true)} />
      <${Contact} t=${t} />
      <${Footer} t=${t} />
      <${DemoModal} open=${demoOpen} onClose=${() => setDemoOpen(false)} t=${t} />
    <//>
  </div>`;
}
