const revealItems = document.querySelectorAll(".reveal");
const tabGroups = document.querySelectorAll("[data-tabs]");
const languageToggle = document.querySelector("[data-language-toggle]");
const languageLabels = document.querySelectorAll("[data-lang-label]");
const previewSlides = document.querySelectorAll(".preview-slide");
const swapCards = document.querySelectorAll(".swap-card");
const timelineItems = document.querySelectorAll(".timeline-item");
const heroShowcase = document.querySelector(".container-scroll-card");
const heroTitle = document.querySelector(".split-title");
const glowCards = document.querySelectorAll(".border-glow-card");
const siteHeader = document.querySelector(".site-header");
const typewriterNode = document.querySelector("[data-typewriter]");
const comparisonBlocks = document.querySelectorAll("[data-comparison]");

let currentLanguage = "en";
let typewriterTimer = 0;
let typewriterLine = 0;
let typewriterChar = 0;

const typewriterLines = {
  en: [
    "Custom-code websites for real businesses",
    "Designed to build trust and credibility",
    "Fast, SEO-ready, and built to convert",
  ],
  cn: [
    "为真实生意打造 custom-code 网站",
    "为信任感与可信度而设计",
    "速度快、SEO-ready，并为转化而建",
  ],
};

const copy = {
  en: {
    navValues: "Our Values",
    navWork: "Work",
    navProcess: "Process",
    navContact: "Contact",
    heroEyebrow: "Custom-code websites for real businesses",
    heroTitle: "Websites built to win trust.",
    heroLede:
      "FujiWorks helps restaurants, SMEs, founders, and service businesses turn a first visit into trust, curiosity, and an easy conversation.",
    heroWhatsapp: "Start on WhatsApp",
    heroWork: "View selected work",
    valuesEyebrow: "Our Values",
    valuesTitle: "Built around what business owners actually need.",
    valuesText:
      "A website should not only look finished. It should explain your value clearly, feel current on mobile, and make the next step effortless.",
    valueOneTitle: "Credible at first glance",
    valueOneText:
      "Your visitor decides quickly whether you feel credible. The opening screen has to carry weight without shouting.",
    valueTwoTitle: "Content that leads",
    valueTwoText:
      "Each section is arranged to answer the next question in the customer’s mind, not to fill space.",
    valueThreeTitle: "Low-friction contact",
    valueThreeText:
      "WhatsApp and email open with ready-to-send messages, so interested people do not get stuck in a long form.",
    problemEyebrow: "The Problem",
    problemTitle: "Many business websites look complete, but still lose the customer.",
    compareOld: "Traditional website",
    compareNew: "FujiWorks direction",
    compareOneBad: "Generic first screen",
    compareOneGood: "A first impression designed to feel credible",
    compareTwoBad: "Long contact form",
    compareTwoGood: "WhatsApp and email with a ready message",
    compareThreeBad: "Services listed without story",
    compareThreeGood: "Clear path from problem to trust to inquiry",
    compareFourBad: "Looks the same as competitors",
    compareFourGood: "Brand-led visual system with memorable motion",
    approachEyebrow: "The Approach",
    approachTitle: "Design the journey from attention to inquiry.",
    approachText:
      "FujiWorks combines visual direction, copy flow, responsive build quality, and direct-contact conversion in one custom-coded experience.",
    stackOneTitle: "See",
    stackOneText: "A sharp first screen that makes the business feel current.",
    stackTwoTitle: "Understand",
    stackTwoText: "Clear sections that explain services without making people work.",
    stackThreeTitle: "Trust",
    stackThreeText: "Selected work, process clarity, and careful mobile behavior.",
    stackFourTitle: "Message",
    stackFourText: "A one-click WhatsApp or email path with prefilled context.",
    servicesEyebrow: "Services",
    servicesTitle: "Custom websites for different business stages.",
    landingTitle: "For a focused offer that needs attention fast.",
    landingText:
      "Best for campaigns, new services, restaurants, clinics, property, events, and businesses that need one clear path to inquiry.",
    businessTitle: "For companies that need a complete online presence.",
    businessText:
      "Best for SMEs, contractors, agencies, colleges, legal firms, and professional services that need structured pages and credibility.",
    ecommerceTitle: "For selling products with a cleaner buying path.",
    ecommerceText:
      "Best for product brands that need store structure, product confidence, mobile buying flow, and future growth options.",
    portfolioTitle: "For showing work with taste and clarity.",
    portfolioText:
      "Best for creatives, consultants, designers, founders, and personal brands that need the work to feel curated, not dumped.",
    workEyebrow: "Selected Work",
    workTitle: "Capability proof across local business categories.",
    workText:
      "The work library spans one-page launches, five-page company sites, and larger business websites across Malaysian and regional industries.",
    processEyebrow: "Process",
    processTitle: "A simple path from business idea to local preview.",
    processOneTitle: "Discover the business",
    processOneText: "Understand what you sell, who should contact you, and what must feel trustworthy.",
    processTwoTitle: "Shape the website direction",
    processTwoText: "Plan page structure, copy flow, visual tone, and the easiest conversion path.",
    processThreeTitle: "Build the custom preview",
    processThreeText: "Develop the page with responsive layout, restrained motion, and real CTA behavior.",
    processFourTitle: "Refine and launch",
    processFourText: "Review the local preview, adjust details, then prepare deployment when the design feels right.",
    reviewEyebrow: "Client Reviews",
    reviewTitle: "Trust after the first click.",
    contactEyebrow: "Contact",
    contactTitle: "Turn Your Ideas Into a Professional Website.",
    contactText:
      "Open WhatsApp or email with the message already prepared. Add your business type if you want, then send.",
    contactWhatsapp: "Message on WhatsApp",
    contactEmail: "Prepare Email",
  },
  cn: {
    navValues: "价值观",
    navWork: "作品",
    navProcess: "流程",
    navContact: "联系",
    heroEyebrow: "为真实生意打造 custom-code 网站",
    heroTitle: "为信任而设计的网站。",
    heroLede:
      "FujiWorks 帮助餐厅、中小企业、创办人和服务型生意，把第一次浏览转化成信任、好奇和轻松联系。",
    heroWhatsapp: "WhatsApp 联系",
    heroWork: "查看作品",
    valuesEyebrow: "我们的价值",
    valuesTitle: "围绕老板真正需要的东西来设计。",
    valuesText:
      "网站不只是看起来完成。它需要清楚说明价值，在手机上感觉现代，并让下一步联系变得轻松。",
    valueOneTitle: "第一眼就建立信任",
    valueOneText: "访客会很快判断你是否可信。首屏需要有分量，但不需要大声喧哗。",
    valueTwoTitle: "内容会带路",
    valueTwoText: "每个 section 都回答客户脑中的下一个问题，而不是为了填满页面。",
    valueThreeTitle: "低阻力联系",
    valueThreeText: "WhatsApp 和 email 会直接打开预填信息，让有兴趣的人不用卡在长表单。",
    problemEyebrow: "问题",
    problemTitle: "很多商业网站看起来完整，却还是流失客户。",
    compareOld: "传统网站",
    compareNew: "FujiWorks 方向",
    compareOneBad: "普通首屏",
    compareOneGood: "为可信度设计第一印象",
    compareTwoBad: "很长的联系表格",
    compareTwoGood: "WhatsApp 和 email 预填信息",
    compareThreeBad: "只列服务，没有故事",
    compareThreeGood: "从问题、信任到询问的清楚路径",
    compareFourBad: "看起来和竞争对手一样",
    compareFourGood: "有品牌感和记忆点的动态视觉",
    approachEyebrow: "方法",
    approachTitle: "设计从注意力到询问的旅程。",
    approachText: "FujiWorks 把视觉方向、文案流程、响应式开发和直接联系转化放在同一个 custom-coded 体验里。",
    stackOneTitle: "看见",
    stackOneText: "有力的首屏，让生意看起来跟得上时代。",
    stackTwoTitle: "理解",
    stackTwoText: "清楚的 section，不让客户费力理解你卖什么。",
    stackThreeTitle: "信任",
    stackThreeText: "精选作品、清楚流程和细致的手机体验。",
    stackFourTitle: "联系",
    stackFourText: "一键打开 WhatsApp 或 email，并带好预填内容。",
    servicesEyebrow: "服务",
    servicesTitle: "不同阶段的生意，需要不同类型的网站。",
    landingTitle: "适合需要快速聚焦一个 offer 的页面。",
    landingText: "适合 campaign、新服务、餐厅、诊所、地产、活动，以及需要一个清楚询问路径的生意。",
    businessTitle: "适合需要完整线上门面的公司。",
    businessText: "适合 SME、承包商、学院、法律服务和专业服务，需要结构化页面和可信度。",
    ecommerceTitle: "适合需要更清楚购买路径的产品生意。",
    ecommerceText: "适合产品品牌，需要商店结构、产品信任感、手机购买流程和未来扩展。",
    portfolioTitle: "适合用更有品味的方式展示作品。",
    portfolioText: "适合创作者、顾问、设计师、创办人和个人品牌，让作品感觉被策划，而不是乱堆。",
    workEyebrow: "精选作品",
    workTitle: "横跨本地行业的能力证明。",
    workText: "作品范围包含一页式网站、五页公司网站，以及更完整的马来西亚和区域商业网站。",
    processEyebrow: "流程",
    processTitle: "从生意想法到本地预览的简单路径。",
    processOneTitle: "了解生意",
    processOneText: "了解你卖什么、谁应该联系你，以及什么地方必须建立信任。",
    processTwoTitle: "定网站方向",
    processTwoText: "规划页面结构、文案流程、视觉语气和最轻松的转化路径。",
    processThreeTitle: "开发本地预览",
    processThreeText: "开发响应式页面、克制动效和真实可用的 CTA 行为。",
    processFourTitle: "调整并上线",
    processFourText: "检查本地预览、调整细节，等设计感觉对了再准备部署。",
    reviewEyebrow: "客户感受",
    reviewTitle: "第一眼之后，留下信任。",
    contactEyebrow: "联系",
    contactTitle: "把你的想法变成专业网站。",
    contactText: "打开 WhatsApp 或 email 时，信息已经准备好。你只需要补充生意类型，然后发送。",
    contactWhatsapp: "WhatsApp 联系",
    contactEmail: "准备 Email",
  },
};

const applyLanguage = (language) => {
  currentLanguage = language;
  document.documentElement.lang = language === "cn" ? "zh-Hans" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (copy[language][key]) {
      node.textContent = copy[language][key];
    }
  });

  languageLabels.forEach((label) => {
    label.classList.toggle("active", label.dataset.langLabel === language);
  });

  splitHeroTitle();
  startTypewriter();
};

languageToggle?.addEventListener("click", () => {
  const current = languageToggle.dataset.current === "cn" ? "en" : "cn";
  languageToggle.dataset.current = current;
  applyLanguage(current);
});

applyLanguage("en");

function startTypewriter() {
  if (!typewriterNode) return;
  window.clearTimeout(typewriterTimer);
  typewriterLine = 0;
  typewriterChar = 0;
  typewriterNode.innerHTML = "";
  tickTypewriter();
}

function tickTypewriter() {
  if (!typewriterNode) return;

  const lines = typewriterLines[currentLanguage] || typewriterLines.en;
  const text = lines[typewriterLine];
  const visible = text.slice(0, typewriterChar);
  typewriterNode.innerHTML = `${visible}<span class="type-caret" aria-hidden="true"></span>`;

  if (typewriterChar < text.length) {
    typewriterChar += 1;
    typewriterTimer = window.setTimeout(tickTypewriter, 42);
    return;
  }

  typewriterTimer = window.setTimeout(() => {
    typewriterChar = 0;
    typewriterLine = (typewriterLine + 1) % lines.length;
    tickTypewriter();
  }, 1400);
}

function splitHeroTitle() {
  if (!heroTitle) return;
  const text = heroTitle.textContent.trim();
  heroTitle.innerHTML = text
    .split(" ")
    .map((word, index) => `<span class="split-word" style="animation-delay:${index * 70}ms">${word}</span>`)
    .join(" ");
}

const updateHeroScroll = () => {
  if (!heroShowcase) return;
  const rect = heroShowcase.getBoundingClientRect();
  const start = window.innerHeight;
  const end = -rect.height * 0.3;
  const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
  const rotate = 18 - progress * 18;
  const scale = 1.06 - progress * 0.06;
  const translate = -80 * progress;

  heroShowcase.style.setProperty("--hero-rotate", `${rotate.toFixed(2)}deg`);
  heroShowcase.style.setProperty("--hero-scale", scale.toFixed(3));
  heroShowcase.style.setProperty("--hero-y", `${translate.toFixed(1)}px`);
};

const updateHeaderState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 120);
};

let ticking = false;
const requestHeroUpdate = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateHeaderState();
    updateHeroScroll();
    ticking = false;
  });
};

window.addEventListener("scroll", requestHeroUpdate, { passive: true });
window.addEventListener("resize", requestHeroUpdate);
updateHeaderState();
updateHeroScroll();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(item);
});

tabGroups.forEach((group) => {
  const buttons = group.querySelectorAll("[data-tab]");
  const panels = group.querySelectorAll("[data-panel]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.tab;

      buttons.forEach((item) => item.classList.toggle("active", item === button));
      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panel === tab);
      });
    });
  });
});

let previewIndex = 0;
setInterval(() => {
  if (!previewSlides.length) return;
  previewSlides[previewIndex].classList.remove("active");
  previewIndex = (previewIndex + 1) % previewSlides.length;
  previewSlides[previewIndex].classList.add("active");
}, 3600);

let swapIndex = 0;
setInterval(() => {
  if (!swapCards.length) return;
  swapCards[swapIndex].classList.remove("active");
  swapIndex = (swapIndex + 1) % swapCards.length;
  swapCards[swapIndex].classList.add("active");
}, 2800);

const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("active", entry.isIntersecting);
    });
  },
  { threshold: 0.48 }
);

timelineItems.forEach((item) => timelineObserver.observe(item));

glowCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dx = x - centerX;
    const dy = y - centerY;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    const edgeX = Math.abs(dx) / centerX;
    const edgeY = Math.abs(dy) / centerY;
    const proximity = Math.min(Math.max(Math.max(edgeX, edgeY) * 100, 0), 100);
    const opacity = Math.min(Math.max((proximity - 42) / 48, 0), 1);

    card.style.setProperty("--cursor-angle", `${angle.toFixed(2)}deg`);
    card.style.setProperty("--edge-proximity", proximity.toFixed(2));
    card.style.setProperty("--glow-opacity", opacity.toFixed(3));
    card.style.setProperty("--glow-x", `${((x / rect.width) * 100).toFixed(2)}%`);
    card.style.setProperty("--glow-y", `${((y / rect.height) * 100).toFixed(2)}%`);
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--edge-proximity", "18");
    card.style.setProperty("--glow-opacity", "0");
  });
});

comparisonBlocks.forEach((block) => {
  const stage = block.querySelector(".comparison-stage");
  if (!stage) return;

  const setSplit = (clientX) => {
    const rect = stage.getBoundingClientRect();
    const percent = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 18), 82);
    stage.style.setProperty("--split", `${percent.toFixed(1)}%`);
  };

  stage.addEventListener("pointermove", (event) => {
    setSplit(event.clientX);
  });

  stage.addEventListener("pointerleave", () => {
    stage.style.setProperty("--split", "52%");
  });
});
