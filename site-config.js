/**
 * ============================================================
 * 双语网站配置文件（中 / EN）
 * 只需修改这一个文件，即可同时替换中英文品牌、商品、价格与联系方式。
 * 修改后运行 `npm run deploy` 即可更新线上网站。
 * ============================================================
 */

window.SITE_CONFIG = {
  defaultLang: "zh",

  // 联系方式（中英文共用）
  contact: {
    wechat: "atelier_contact",
    email: "hello@example.com",
    phone: "+86 138-0000-0000",
    hoursZh: "工作日 09:30 – 20:00",
    hoursEn: "Mon–Fri, 09:30 – 20:00 (CST)",
    areaZh: "线上沟通 · 全国及海外可协作",
    areaEn: "Global Remote · Direct Dispatch",
  },

  // 静态界面文案（中 / EN）
  ui: {
    zh: {
      pageTitle: "序物 · ATELIER — 精选产品与定制服务",
      announcement: "新客预约可免费获取需求沟通与参考方案",
      announcementCta: "联系咨询 →",
      brandName: "序物 · ATELIER",
      brandTagline: "精选产品 · 定制服务",
      nav: {
        catalog: "目录",
        process: "流程",
        reviews: "评价",
        faq: "问答",
        contact: "联系",
      },
      mobileLangLabel: "界面语言 / Language",
      inquiryBtn: "意向清单",
      hero: {
        eyebrow: "PRODUCT & STUDIO",
        title: "克制而考究的产品与服务，让每一次交付都值得信赖",
        subtitle:
          "浏览精选产品、定制服务与组合方案。将感兴趣的项目加入意向清单，一键生成摘要发送沟通。",
        primaryCta: "浏览目录",
        downloadLabel: "下载简介手册",
        trustBadges: ["透明报价", "一对一对接", "品质交付"],
        cardIndex: "Featured Edition",
        cardTitle: "产品 × 服务 × 方案",
        cardSub: "支持按需定制",
        metrics: [
          { value: "2h", label: "平均响应" },
          { value: "98%", label: "客户满意" },
          { value: "1v1", label: "专人跟进" },
        ],
      },
      catalog: {
        kicker: "CATALOG",
        title: "精选目录",
        desc: "当前为简洁示例条目，随时可在 site-config.js 中替换为你自己的业务。",
        searchPlaceholder: "搜索名称或关键词…",
        emptyText: "未找到匹配项目，试试其他关键词。",
        resetBtn: "重置筛选",
        detailBtn: "详情",
        addBtn: "+ 清单",
      },
      process: {
        kicker: "PROCESS",
        title: "合作流程",
        desc: "四步完成沟通与交付，节奏清晰。",
      },
      reviews: {
        kicker: "TESTIMONIALS",
        title: "客户反馈",
        desc: "以下为演示评价，上线前可替换为真实客户声音。",
      },
      faq: {
        kicker: "FAQ",
        title: "常见问题",
      },
      contact: {
        kicker: "INQUIRY",
        title: "有合作或选购想法？",
        desc: "可以把项目加入右上角「意向清单」一键复制发送，或直接下载简介手册与我们联系。",
        copyWechatBtn: "复制微信号",
        downloadBtn: "下载简介手册",
        labels: {
          wechat: "微信 / WeChat",
          email: "电子邮箱 / Email",
          phone: "电话与时间",
          area: "服务范围",
        },
      },
      modal: {
        priceLabel: "参考报价",
        deliveryLabel: "交付参考",
        wechatBtn: "先加微信沟通",
        addBtn: "加入意向清单",
      },
      drawer: {
        title: "意向清单",
        subtitle: "确认后一键复制，发送给客服即可",
        emptyTitle: "清单暂为空",
        emptyDesc: "点击卡片上的「+ 清单」，可汇总预估金额并生成询价摘要。",
        removeBtn: "移除",
        totalLabel: "预估合计",
        hint: "金额为参考报价，最终细节以双方确认为准。",
        copyBtn: "复制清单发送",
        clearBtn: "清空清单",
        msgHeader: "你好，我想咨询以下项目：",
        msgTotal: "预估合计：",
        msgFooter: "请帮忙确认档期/库存与最终报价，谢谢。",
      },
      toasts: {
        added: (name) => `已加入「${name}」`,
        empty: "请先添加项目到意向清单",
        copiedInquiry: "已复制意向清单，直接粘贴发送即可",
        copiedWechat: (id) => `已复制微信号：${id}`,
        cleared: "已清空意向清单",
        copyFailed: "复制失败，请手动复制",
      },
      currency: "¥",
      footerCopy: "© 2026 序物 · ATELIER. All rights reserved.",
      footerNote: "Hosted on Cloudflare Workers / Pages · 中文 / EN",
    },

    en: {
      pageTitle: "ATELIER — Curated Products & Studio Services",
      announcement: "Complimentary discovery call & tailored quote for new clients",
      announcementCta: "Inquire →",
      brandName: "ATELIER",
      brandTagline: "Curated Goods & Services",
      nav: {
        catalog: "Catalog",
        process: "Process",
        reviews: "Reviews",
        faq: "FAQ",
        contact: "Contact",
      },
      mobileLangLabel: "Language / 语言",
      inquiryBtn: "Inquiry List",
      hero: {
        eyebrow: "PRODUCT & STUDIO",
        title: "Thoughtful products and tailored services, delivered with clarity",
        subtitle:
          "Explore curated offerings, studio services, and bundled packages. Save items to your inquiry list and share a clean summary in one click.",
        primaryCta: "Explore Catalog",
        downloadLabel: "Download Brochure",
        trustBadges: ["Transparent pricing", "Direct 1-on-1 contact", "Reliable delivery"],
        cardIndex: "Featured Edition",
        cardTitle: "Goods × Services × Packages",
        cardSub: "Custom available",
        metrics: [
          { value: "2h", label: "Avg. reply" },
          { value: "98%", label: "Satisfaction" },
          { value: "1v1", label: "Dedicated" },
        ],
      },
      catalog: {
        kicker: "CATALOG",
        title: "Selected Offerings",
        desc: "Minimal sample entries ready to be replaced with your own business inside site-config.js.",
        searchPlaceholder: "Search items or keywords…",
        emptyText: "No matching items found. Try another keyword.",
        resetBtn: "Reset filters",
        detailBtn: "Details",
        addBtn: "+ Add",
      },
      process: {
        kicker: "PROCESS",
        title: "How It Works",
        desc: "Four clear steps from selection to final delivery.",
      },
      reviews: {
        kicker: "TESTIMONIALS",
        title: "Client Notes",
        desc: "Placeholder feedback — swap in real client quotes anytime.",
      },
      faq: {
        kicker: "FAQ",
        title: "Common Questions",
      },
      contact: {
        kicker: "INQUIRY",
        title: "Ready to start a conversation?",
        desc: "Add items to your Inquiry List for a quick summary, download our brochure, or reach out directly.",
        copyWechatBtn: "Copy WeChat ID",
        downloadBtn: "Download Brochure",
        labels: {
          wechat: "WeChat",
          email: "Email",
          phone: "Phone & Hours",
          area: "Coverage",
        },
      },
      modal: {
        priceLabel: "Reference price",
        deliveryLabel: "Estimated lead time",
        wechatBtn: "Copy WeChat",
        addBtn: "Add to Inquiry List",
      },
      drawer: {
        title: "Inquiry List",
        subtitle: "Copy once and send to confirm availability & details",
        emptyTitle: "Your list is empty",
        emptyDesc: "Select “+ Add” on any item to estimate your total and generate a ready-to-send inquiry.",
        removeBtn: "Remove",
        totalLabel: "Estimated total",
        hint: "Reference estimate only. Final terms confirmed upon inquiry.",
        copyBtn: "Copy Inquiry Summary",
        clearBtn: "Clear List",
        msgHeader: "Hello, I would like to inquire about:",
        msgTotal: "Estimated total: ",
        msgFooter: "Could you confirm availability and final pricing? Thank you.",
      },
      toasts: {
        added: (name) => `Added “${name}”`,
        empty: "Add at least one item first",
        copiedInquiry: "Inquiry summary copied to clipboard",
        copiedWechat: (id) => `WeChat ID copied: ${id}`,
        cleared: "Inquiry list cleared",
        copyFailed: "Copy failed — please copy manually",
      },
      currency: "$",
      footerCopy: "© 2026 ATELIER. All rights reserved.",
      footerNote: "Hosted on Cloudflare Workers / Pages · 中文 / EN",
    },
  },

  // 可下载手册（中英文各一份）
  catalogDownload: {
    zh: {
      href: "downloads/catalog-zh.txt",
      filename: "ATELIER-简介与参考报价手册-中文.txt",
    },
    en: {
      href: "downloads/catalog-en.txt",
      filename: "ATELIER-Brochure-EN.txt",
    },
  },

  // 分类（切换语言后自动保持当前选中分类）
  categories: [
    { id: "all", zh: "全部", en: "All" },
    { id: "products", zh: "精选产品", en: "Products" },
    { id: "services", zh: "定制服务", en: "Services" },
    { id: "packages", zh: "组合方案", en: "Packages" },
  ],

  // 产品与服务（简洁通用占位条目，可自由替换为任意行业）
  offerings: [
    {
      id: "signature-edition",
      categoryId: "products",
      badgeTone: "bronze",
      priceZh: 320,
      priceEn: 48,
      illustration: "vessel",
      zh: {
        name: "主推标准款 · No.01",
        badge: "精选",
        unit: "件",
        delivery: "现货速发",
        summary: "兼具质感与实用性的核心主打款，适合个人日常与礼赠场景。",
        description:
          "此处用于展示你的核心主推产品。替换文案后即可呈现材质工艺、规格参数与售后承诺，保持简洁克制的浏览体验。",
        highlights: ["简洁耐看的设计语言", "支持零售与小批量采购", "标准包装，可按需定制"],
      },
      en: {
        name: "Signature Edition · No.01",
        badge: "Featured",
        unit: "unit",
        delivery: "Ships in 24–48h",
        summary: "A balanced flagship piece crafted for everyday utility and gifting.",
        description:
          "Designed as a clean showcase slot for your primary product. Swap in materials, dimensions, and warranty notes while keeping the gallery layout uncluttered.",
        highlights: ["Timeless minimalist profile", "Single or small-batch ordering", "Protective standard packaging"],
      },
    },
    {
      id: "curated-set",
      categoryId: "products",
      badgeTone: "forest",
      priceZh: 580,
      priceEn: 85,
      illustration: "monolith",
      zh: {
        name: "典藏礼盒套装 · No.02",
        badge: "新品",
        unit: "套",
        delivery: "48 小时内发出",
        summary: "多件搭配组合装，附赠定制外盒与卡片，适合商务往来与节日心意。",
        description:
          "适合用来展示你的系列套装、礼盒或进阶版产品。支持企业定制徽标与贺卡文案，交付体验统一而完整。",
        highlights: ["组合搭配，更具性价比", "可附定制贺卡与腰封", "支持批量团购阶梯价"],
      },
      en: {
        name: "Curated Gift Set · No.02",
        badge: "New",
        unit: "set",
        delivery: "Dispatches in 48h",
        summary: "Thoughtfully paired edition box ideal for corporate or personal gifting.",
        description:
          "A versatile slot for product bundles or seasonal releases. Optional custom sleeve and greeting card available for orders over 10 sets.",
        highlights: ["Harmonized multi-piece pairing", "Optional custom branding card", "Volume pricing available"],
      },
    },
    {
      id: "visual-direction",
      categoryId: "services",
      badgeTone: "forest",
      priceZh: 1280,
      priceEn: 180,
      illustration: "canvas",
      zh: {
        name: "品牌视觉与页面设计",
        badge: "推荐",
        unit: "套",
        delivery: "约 5–7 个工作日",
        summary: "围绕产品气质梳理视觉规范、主图与介绍页面，提升第一眼信任感。",
        description:
          "从色彩、字体到版式节奏进行一对一设计沟通，交付多端适配的展示素材与可编辑源文件，并包含两轮细节优化。",
        highlights: ["统一视觉调性与版式", "交付高清成品及源文件", "含 2 轮细节修改"],
      },
      en: {
        name: "Visual Identity & Page Design",
        badge: "Popular",
        unit: "project",
        delivery: "5–7 business days",
        summary: "Cohesive art direction, key visuals, and responsive presentation pages.",
        description:
          "One-on-one creative direction covering palette, typography, and layout hierarchy. Includes desktop and mobile-ready exports plus two rounds of refinement.",
        highlights: ["Unified visual system", "High-res exports & source files", "Two revision rounds included"],
      },
    },
    {
      id: "advisory-session",
      categoryId: "services",
      badgeTone: "",
      priceZh: 880,
      priceEn: 125,
      illustration: "compass",
      zh: {
        name: "一对一咨询与方案规划",
        badge: "",
        unit: "次",
        delivery: "预约后 3 天内",
        summary: "针对项目启动、产品定位或线上转化，提供清晰可落地的执行建议。",
        description:
          "包含一次深度线上沟通与精炼的行动纪要，帮助你快速理清优先级，避免在早期试错上浪费时间与预算。",
        highlights: ["60–90 分钟深度沟通", "整理可执行的下一步清单", "附带 7 天后续答疑"],
      },
      en: {
        name: "1-on-1 Advisory Session",
        badge: "",
        unit: "session",
        delivery: "Within 3 days",
        summary: "Focused guidance on positioning, launch planning, and practical next steps.",
        description:
          "An in-depth strategy call followed by a concise action brief to help you prioritize clearly and move forward with confidence.",
        highlights: ["60–90 minute focused call", "Written action roadmap", "7-day follow-up Q&A"],
      },
    },
    {
      id: "launch-package",
      categoryId: "packages",
      badgeTone: "bronze",
      priceZh: 1980,
      priceEn: 280,
      illustration: "arch",
      zh: {
        name: "启动整合方案",
        badge: "组合优惠",
        unit: "套",
        delivery: "约 7–10 个工作日",
        summary: "将展示站点上线、视觉整理与前期咨询打包，一次完成对外亮相准备。",
        description:
          "面向新品牌或新业务的轻量起步方案，减少多头对接成本，让你的核心产品与服务快速拥有体面的线上门面。",
        highlights: ["中英双语展示站部署", "核心视觉与手册排版", "含启动前 1 对 1 沟通"],
      },
      en: {
        name: "Launch Essentials Package",
        badge: "Bundle",
        unit: "package",
        delivery: "7–10 business days",
        summary: "Website launch, core visuals, and strategy alignment in one streamlined scope.",
        description:
          "Tailored for new ventures or product launches seeking a polished, bilingual online presence without coordinating multiple vendors.",
        highlights: ["Bilingual site deployment", "Key visuals & brochure layout", "Pre-launch advisory call"],
      },
    },
    {
      id: "ongoing-care",
      categoryId: "packages",
      badgeTone: "",
      priceZh: 2680,
      priceEn: 380,
      illustration: "balance",
      zh: {
        name: "季度内容与维护计划",
        badge: "长期合作",
        unit: "季",
        delivery: "签约即刻开启",
        summary: "按季度协助更新商品资料、视觉海报与页面内容，持续保持在线状态。",
        description:
          "适合有定期上新或活动节奏的团队，提供稳定响应通道与基础运维支持，让你专注于核心业务本身。",
        highlights: ["季度多次内容更新", "活动物料与排版支持", "优先沟通与响应通道"],
      },
      en: {
        name: "Quarterly Care Retainer",
        badge: "Ongoing",
        unit: "quarter",
        delivery: "Immediate kickoff",
        summary: "Recurring catalog updates, seasonal graphics, and attentive site maintenance.",
        description:
          "Ideal for teams with regular launches or campaigns who want dependable updates and priority support on a flexible quarterly schedule.",
        highlights: ["Scheduled catalog updates", "Campaign visual support", "Priority response channel"],
      },
    },
  ],

  // 合作流程
  process: {
    zh: [
      { step: "01", title: "浏览与挑选", desc: "在目录中筛选产品或服务，加入意向清单。" },
      { step: "02", title: "一键发摘要", desc: "复制生成的清单发至微信或邮箱，快速开启沟通。" },
      { step: "03", title: "确认并执行", desc: "核对规格、周期与最终报价后安排发货或制作。" },
      { step: "04", title: "交付与维护", desc: "验收完成后提供持续售后与后续更新支持。" },
    ],
    en: [
      { step: "01", title: "Select", desc: "Browse curated offerings and add items to your list." },
      { step: "02", title: "Share", desc: "Copy the summary in one click and message us directly." },
      { step: "03", title: "Confirm", desc: "Align on specs, timeline, and quote before kickoff." },
      { step: "04", title: "Deliver", desc: "Receive finished work with ongoing post-launch care." },
    ],
  },

  // 客户评价
  testimonials: {
    zh: [
      {
        quote: "整体页面很克制、高级感足，发给客户看报价和下载手册非常体面。",
        name: "林先生",
        role: "独立工作室主理人",
      },
      {
        quote: "意向清单一键复制发微信很方便，不用再反复截图确认数量。",
        name: "周女士",
        role: "项目采购负责人",
      },
      {
        quote: "支持中英文一键切换，海外客户也能直接看懂我们的服务和流程。",
        name: "陈先生",
        role: "品牌顾问",
      },
    ],
    en: [
      {
        quote: "Clean, calm, and refined. Sharing our offerings and brochure now feels effortless.",
        name: "Alex L.",
        role: "Independent Studio Founder",
      },
      {
        quote: "The one-click inquiry list saves so much back-and-forth when quoting packages.",
        name: "Claire Z.",
        role: "Operations Lead",
      },
      {
        quote: "Built-in Chinese and English switching makes it easy to serve international clients.",
        name: "Daniel C.",
        role: "Brand Consultant",
      },
    ],
  },

  // 常见问题
  faqs: {
    zh: [
      {
        q: "为什么采用「意向清单」而不是直接在线支付？",
        a: "方便在成交前核对库存、定制细节或档期；确认后支持多种常规付款方式，未来需要时也可随时接入在线收款。",
      },
      {
        q: "以后如何换成我自己的产品、图片和文字？",
        a: "所有中英文内容都集中在 public/site-config.js 中，修改保存后运行 npm run deploy 即可在几十秒内更新线上网站。",
      },
      {
        q: "切换语言时，已经加入清单的项目会丢失吗？",
        a: "不会。清单中的项目会自动保留并实时切换成对应的中文或英文名称与参考价格。",
      },
      {
        q: "是否支持企业采购、长期合作或定制需求？",
        a: "支持。在清单中调整数量或通过微信直接说明需求即可，我们会提供对应方案与报价。",
      },
    ],
    en: [
      {
        q: "Why an Inquiry List instead of direct checkout?",
        a: "It lets us confirm availability, scope, or custom preferences before payment. Online checkout gateways can always be added later as needed.",
      },
      {
        q: "How do I replace the sample content with my own business?",
        a: "Edit public/site-config.js to update both Chinese and English copy, then run npm run deploy to publish changes in seconds.",
      },
      {
        q: "Will switching languages clear my Inquiry List?",
        a: "No. Your selected items and quantities persist and immediately re-render in the active language.",
      },
      {
        q: "Do you accept bulk orders or custom requests?",
        a: "Yes. Adjust quantities in your list or contact us directly to discuss tailored timelines and volume pricing.",
      },
    ],
  },
};
