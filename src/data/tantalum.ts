import { images } from "./images";

export const tantalumEnquirySubject = "Tantalum / coltan";

export const tantalumEnquiryPath = `/contact?subject=${encodeURIComponent(
  tantalumEnquirySubject,
)}`;

export const tantalumZhPath = "/tantalum/zh";

export const tantalumLanguages = {
  en: "/tantalum",
  "zh-CN": tantalumZhPath,
  "x-default": "/tantalum",
} as const;

export const tantalumEnquiryPathZh = `${tantalumEnquiryPath}&lang=zh`;

export const tantalumProductOptions = [
  "Coltan concentrate (tantalite)",
  "Tantalum metal or powder",
  "Other (describe in the message)",
] as const;

export const tantalumProductOptionsZh = [
  "钽铌精矿（钶钽铁矿）",
  "钽金属或钽粉",
  "其他（请在留言说明）",
] as const;

export const tantalumHeroImage = images.esg.sourcing;

export const tantalumPageMeta = {
  title: "Tantalum & Coltan Uganda | Responsible 3TG Enquiries",
  description:
    "Enquire about responsible tantalum and coltan from Kampala. OECD-aligned 3TG due diligence, origin records, and written terms. Not a standing stock catalogue. Diamond Capital Africa.",
  path: "/tantalum",
  keywords: [
    "buy tantalum Uganda",
    "coltan Uganda",
    "tantalum export Uganda",
    "coltan export East Africa",
    "tantalum concentrate Uganda",
    "responsible coltan sourcing",
    "conflict free tantalum Africa",
    "3TG minerals Uganda",
    "ICGLR tantalum",
    "tantalum buyer Uganda",
    "coltan Kampala",
    "Great Lakes tantalum",
    "China tantalum import",
    "tantalum CIF China",
  ],
};

export const tantalumZhPageMeta = {
  title: "乌干达钽矿与钶钽铁矿询盘 | 坎帕拉负责任3TG采购",
  description:
    "从乌干达坎帕拉提交钽矿、钽铌精矿或钶钽铁矿询盘。需产地文件与尽职调查，书面条款报价。非现货库存目录。Diamond Capital Africa。",
  path: tantalumZhPath,
  keywords: [
    "乌干达钽矿",
    "非洲钽精矿",
    "钶钽铁矿采购",
    "钽铌矿乌干达",
    "坎帕拉钽矿",
    "负责任钽供应链",
    "刚果钽矿",
    "五氧化二钽",
    "3TG尽职调查",
    "中国钽采购非洲",
    "钽铌精矿进口",
    "非洲钶钽矿",
  ],
};

export const tantalumIntro =
  "Tantalum is a critical industrial metal. Most of it starts as coltan — columbite-tantalite ore — mined in the Great Lakes region and sold as concentrate graded on contained Ta₂O₅. Diamond Capital Africa's principal product remains assay-verified gold. This page is an enquiry desk for processors, trading houses and manufacturers that need documented tantalum or coltan, not a catalogue of standing stock.";

export const tantalumHighlights = [
  "Enquiry only: no online inventory, no published tonne figure, no spot ticker",
  "Coltan concentrate or tantalum metal, described in writing before anyone travels or pays",
  "OECD Due Diligence for 3TG minerals, origin records, and chain of custody",
  "A lot moves only under the applicable Uganda mineral dealer and export permits",
  "Gold savings, the gold network, and the proposed gold refinery stay gold-only",
];

export const tantalumSections = [
  {
    id: "what-we-do",
    title: "What this desk does",
    body: "Send the company, country, product form, monthly volume, and destination. Diamond Capital Africa replies when a documented lot can be discussed. The written terms name the material, the grade or assay basis, the quantity, the price basis, and the delivery point. If the file cannot support origin and licence checks, there is no offer.",
  },
  {
    id: "coltan-vs-tantalum",
    title: "Coltan and tantalum are not the same product",
    body: "Coltan is the ore. Buyers usually purchase tantalite concentrate and pay on contained tantalum pentoxide (Ta₂O₅), with niobium reported alongside. Tantalum metal, powder and mill products sit further down the chain, after a processor that can meet Responsible Minerals Assurance Process (RMAP) expectations. Name the form you actually take. A request for “coltan bars” or a gold-style kilo price is not a workable specification.",
  },
  {
    id: "east-africa",
    title: "Why East Africa is on the map",
    body: "The Democratic Republic of the Congo supplies about half of world mine output of tantalum. Rwanda, Nigeria and Brazil follow. Uganda is a licensed trading jurisdiction on that corridor, with the International Conference on the Great Lakes Region (ICGLR) Regional Certification Mechanism written into the Mining and Minerals Act 2022. That geography is why due diligence is the product, not a footnote. It is also why this site does not treat Uganda as a substitute origin stamp for undocumented ore.",
  },
  {
    id: "china",
    title: "China buyers",
    body: "China is a leading importer of tantalite concentrate. Processors and trading houses in China can enquire in Simplified Chinese. Name the product form, Ta₂O₅ range if you have one, monthly volume, and destination port. CIF China or FOB Kampala is discussed in the written terms. Origin, licence and assay records still have to stand up to a third-party check. A Kampala address is not a Chinese-customs origin.",
  },
  {
    id: "due-diligence",
    title: "What has to be on the file",
    body: "A serious 3TG file identifies the supplier, the mine or washing site where records exist, the transport legs, and the export permits. OECD Annex II red flags — conflict finance, child labour, forced labour, bribery, and fraudulent documentation — stop the lot. ICGLR certificates, chain-of-custody logs, and an assay that matches the bags or drums belong with the offer. A photograph of a certificate is not the file.",
  },
  {
    id: "not-gold",
    title: "This is not the gold desk",
    body: "Gold trades as assay-verified bars, FOB Kampala or CIF Dubai, with a published spot. Tantalum does not. Concentrate is industrial cargo. Pricing follows Ta₂O₅ content and the contract, not the gold ticker. The proposed Kampala gold refinery and assay laboratory are gold projects. They do not process coltan. Gold Savings and the institutional gold network are unchanged.",
  },
] as const;

export const tantalumFaqs = [
  {
    question: "Does Diamond Capital Africa sell tantalum from stock?",
    answer:
      "No. The tantalum page is an enquiry desk. There is no standing online catalogue and no published stock figure. A lot is discussed only when origin, licence and assay records can support a written offer.",
  },
  {
    question: "What is the difference between coltan and tantalum?",
    answer:
      "Coltan is columbite-tantalite ore. Tantalum is the metal extracted from it. Most first-step buyers take tantalite concentrate graded on Ta₂O₅. Capacitor and alloy users take metal or powder from a downstream processor.",
  },
  {
    question: "Is a gold dealer licence enough to export coltan?",
    answer:
      "No. Uganda mineral dealer and export permits are specific to the mineral. Diamond Capital Africa will only transact tantalum or coltan under the permits that name that mineral. Buyers should confirm licence details on the Uganda Mining Cadastre.",
  },
  {
    question: "Will the proposed gold refinery process tantalum?",
    answer:
      "No. The planned Kampala facility is a gold refinery and assay laboratory. Tantalum processing is a different plant and is not part of that project.",
  },
  {
    question: "Can Chinese buyers enquire in Chinese?",
    answer:
      "Yes. Use the Simplified Chinese page and send company, country, product form, monthly volume, and destination. Commercial terms are still confirmed in writing. Gold remains the principal product.",
  },
  {
    question: "What should a first enquiry include?",
    answer:
      "Company name, country, product form (concentrate, metal, or other), monthly volume, destination, and the origin or certification standard you can accept. Leave passport copies and bank instruments out of the first message.",
  },
  {
    question: "Does this change the gold business?",
    answer:
      "No. Assay-verified gold remains the principal product. Gold Savings, the gold network, bar formats, and the gold market ticker are unchanged.",
  },
];

export const tantalumWhatsAppText =
  "Hello, I want to enquire about tantalum / coltan. My company, country, product form, monthly volume, and destination:";

export const tantalumWhatsAppTextZh =
  "您好，我想咨询钽矿/钶钽铁矿。公司、国家、产品形态、月采购量、目的地如下：";

export function tantalumWhatsAppHref(tel: string, text: string) {
  return `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export const tantalumZh = {
  eyebrow: "关键矿产询盘窗口",
  h1: "坎帕拉钽矿与钶钽铁矿询盘",
  lede: "面向有产地文件的钽铌精矿或钽金属询盘。黄金仍是主业。本页不是现货库存目录。",
  introTitle: "第二矿种，书面条款",
  intro:
    "钽是关键工业金属。多数货源来自大湖地区的钶钽铁矿，以含五氧化二钽（Ta₂O₅）计价的精矿成交。Diamond Capital Africa 的主业仍是经化验的黄金。本页供冶炼加工企业、贸易商和制造商提交可核验的钽或钶钽铁矿询盘，不是现货目录。",
  highlights: [
    "仅接受询盘：无在线库存、无公布吨位、无现货行情",
    "钽铌精矿或钽金属须在书面条款中写明，然后才谈出行或付款",
    "遵循经合组织3TG（锡、钽、钨、金）尽职调查、产地文件与监管链",
    "只有在乌干达相应矿产经销与出口许可覆盖该矿种时，货批才能推进",
    "黄金储蓄、黄金网络和拟建黄金精炼厂仍只做黄金",
  ],
  enquiryTitle: "提交钽矿询盘",
  enquiryBody:
    "请向 Tim 提供公司、国家、产品形态、月采购量和目的地。可用简体中文。",
  cta: "提交中文询盘",
  whatsappCta: "WhatsApp 中文咨询",
  statusLabel: "说明",
  statusBody:
    "本页是询盘窗口，不是钽现货目录，也不表示黄金经销许可自动覆盖钶钽铁矿。货批仅在适用的乌干达矿产经销与出口许可下推进，并须提供买方可核验的产地与监管链文件。",
  chinaNote:
    "中国是钽精矿的主要进口市场之一。欢迎以简体中文询盘。价格、品位和交货以书面为准，不是网站报价。",
  faqTitle: "常见问题",
  sections: [
    {
      id: "what-we-do",
      title: "本窗口做什么",
      body: "请发送公司、国家、产品形态、月采购量和目的地。有可核验货批时，Diamond Capital Africa 才会回复。书面条款写明物料、品位或化验基准、数量、价格基准和交货点。档案无法支持产地与许可核验，即无报价。",
    },
    {
      id: "coltan-vs-tantalum",
      title: "钶钽矿与钽不是同一种产品",
      body: "钶钽铁矿是矿石。买方通常采购钽铌精矿，按含五氧化二钽（Ta₂O₅）计价，并同时报铌。钽金属、钽粉和加工材位于下游，一般由可通过负责任矿产保证流程（RMAP）审核的加工企业供应。请写明您实际采购的形态。索要“钶钽金条”或套用黄金公斤价，无法形成可执行规格。",
    },
    {
      id: "east-africa",
      title: "东非为何出现在采购地图上",
      body: "刚果民主共和国约占全球钽矿产量的一半，其后是卢旺达、尼日利亚和巴西。乌干达是该走廊上的持牌贸易辖区，《2022年矿业与矿产法》已纳入大湖地区国际会议（ICGLR）区域认证机制。正因如此，尽职调查是产品本身，不是附注。本站也不把乌干达当作无文件矿石的产地印章。",
    },
    {
      id: "china",
      title: "面向中国采购商",
      body: "中国是钽精矿的主要进口国之一。冶炼厂、钽电容器产业链和贸易公司可用简体中文询盘。请写明产品形态、如有则写明 Ta₂O₅ 区间、月采购量和目的港。FOB 坎帕拉或 CIF 中国在书面条款中约定。产地、许可和化验文件仍须经得起第三方核对。坎帕拉地址不能替代原产地，也不能直接作为中国海关原产声明。",
    },
    {
      id: "due-diligence",
      title: "档案里必须有什么",
      body: "完整的3TG档案应能识别供应商、有记录的矿山或洗矿点、运输环节和出口许可。经合组织附件二红旗——冲突融资、童工、强迫劳动、贿赂和伪造文件——即终止该货批。ICGLR 证书、监管链记录、以及与袋装或桶装标识一致的化验报告须随报价提供。证书照片不是档案。",
    },
    {
      id: "not-gold",
      title: "这不是黄金业务",
      body: "黄金按化验金条、FOB 坎帕拉或 CIF 迪拜、以及公开现货价交易。钽不是这样。精矿是工业货物，价格随 Ta₂O₅ 含量和合同走，不跟黄金行情。拟建的坎帕拉黄金精炼厂和化验室只做黄金，不处理钶钽矿。黄金储蓄和机构黄金网络不变。",
    },
  ],
  faqs: [
    {
      question: "Diamond Capital Africa 是否有钽现货出售？",
      answer:
        "没有。钽页面是询盘窗口，没有在线现货目录，也没有公布库存吨位。只有在产地、许可和化验文件能够支持书面报价时，才讨论货批。",
    },
    {
      question: "钶钽矿和钽有什么区别？",
      answer:
        "钶钽铁矿是矿石，钽是从中提取的金属。大多数第一手买方采购按 Ta₂O₅ 计价的钽铌精矿。电容器和合金用户从下游加工企业采购金属或钽粉。",
    },
    {
      question: "黄金经销许可是否足以出口钶钽矿？",
      answer:
        "不能。乌干达矿产经销和出口许可按矿种核发。Diamond Capital Africa 仅在许可载明钽或钶钽铁矿时才进行该矿种交易。买方应在乌干达矿业地籍系统核验许可，而不是只看网站。",
    },
    {
      question: "拟建黄金精炼厂会处理钽吗？",
      answer:
        "不会。拟建坎帕拉设施是黄金精炼厂和化验室。钽加工是另一套装置，不属于该项目。",
    },
    {
      question: "中国买家可以用中文询盘吗？",
      answer:
        "可以。请使用本简体中文页面，写明公司、国家、产品形态、月采购量和目的地。商务条款仍以书面确认为准。黄金仍是主业。",
    },
    {
      question: "第一次询盘应写什么？",
      answer:
        "公司名称、国家、产品形态（精矿、金属或其他）、月采购量、目的地，以及您可接受的产地或认证标准。第一封邮件不要附护照或银行票据。",
    },
    {
      question: "这会改变黄金业务吗？",
      answer:
        "不会。经化验的黄金仍是主产品。黄金储蓄、黄金网络、金条规格和黄金行情不变。",
    },
  ],
  links: [
    { href: "/guides/tantalum-coltan-uganda", label: "英文采购指南" },
    { href: "/tantalum", label: "English page" },
    { href: "/sustainability", label: "负责任采购" },
    { href: "/contact?subject=Buy%20Gold", label: "黄金询盘" },
  ],
} as const;

export const tantalumFormZh = {
  heroTitle: "钽矿询盘",
  heroLede:
    "请填写公司、国家、产品形态、月采购量和目的地。我们以书面回复。黄金业务请使用英文页面。",
  getInTouch: "联系方式",
  headOffice: "总部",
  whatsapp: "WhatsApp",
  whatsappCta: "用 WhatsApp 发送中文询盘",
  chatWith: "联系",
  email: "邮箱",
  hours: "工作时间",
  weekdays: "周一至周五：8:00–18:00（东非时间）",
  saturday: "周六：9:00–13:00（东非时间）",
  name: "姓名",
  emailLabel: "邮箱",
  phone: "电话",
  company: "公司",
  country: "国家",
  product: "产品形态",
  volume: "月采购量",
  volumePlaceholder: "例如：5 吨精矿",
  destination: "目的地",
  destinationPlaceholder: "目的港或交货地",
  message: "留言（可选）",
  submit: "提交钽矿询盘",
  sending: "正在发送…",
  successTitle: "询盘已收到",
  successBody: "您的编号是",
  successNote: "我们将在一个工作日内回复。",
  another: "再发一封询盘",
  nameRequired: "请填写姓名",
  emailRequired: "请填写邮箱",
  emailInvalid: "请输入有效邮箱",
  companyRequired: "请填写公司",
  countryRequired: "请填写国家",
  productRequired: "请选择产品形态",
  volumeRequired: "请填写月采购量",
  destinationRequired: "请填写目的地",
  networkError: "网络错误，请重试。",
  noteTitle: "中文钽矿询盘",
  noteBody:
    "本表仅用于钽矿/钶钽铁矿询盘，不是现货下单。黄金采购请使用英文联系页。",
} as const;
