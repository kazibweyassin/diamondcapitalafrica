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
  title: "Tantalum & Coltan Uganda | Kampala Supply for Processors",
  description:
    "Source tantalum and coltan from Kampala. Concentrate or metal, written quotes, OECD-aligned origin records. Chinese-language desk for China buyers. Diamond Capital Africa.",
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
  title: "乌干达钽矿与钶钽铁矿 | 坎帕拉供应中国采购商",
  description:
    "从乌干达坎帕拉采购钽矿、钽铌精矿或钶钽铁矿。书面报价，产地与化验文件齐全，支持简体中文。Diamond Capital Africa。",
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
  "Tantalum is a critical industrial metal. Most of it starts as coltan — columbite-tantalite from the Great Lakes region — and trades as concentrate graded on contained Ta₂O₅. Diamond Capital Africa quotes documented lots from Kampala for processors, trading houses and manufacturers. Every offer is written: material, grade, quantity, price basis, and delivery.";

export const tantalumHighlights = [
  "Written quotes for coltan concentrate or tantalum metal",
  "Grade, quantity, price basis, and delivery named in the offer",
  "OECD 3TG due diligence, origin records, and assay with the lot",
  "Kampala desk on the Great Lakes supply corridor",
  "Simplified Chinese for China processors and trading houses",
];

export const tantalumSections = [
  {
    id: "what-we-do",
    title: "How to request supply",
    body: "Send your company, country, product form, monthly volume, and destination. Diamond Capital Africa replies with written terms: the material, the grade or assay basis, the quantity, the price basis, and the delivery point. Quotes are prepared against lots that carry origin, licence, and assay records.",
  },
  {
    id: "coltan-vs-tantalum",
    title: "Concentrate or metal",
    body: "Coltan is the ore. Most first-step buyers take tantalite concentrate and pay on contained tantalum pentoxide (Ta₂O₅), with niobium reported alongside. Tantalum metal, powder and mill products sit further down the chain, after a processor that can meet Responsible Minerals Assurance Process (RMAP) expectations. Tell us the form you take and, if you have it, the Ta₂O₅ range. We quote to that specification.",
  },
  {
    id: "east-africa",
    title: "Why source through Kampala",
    body: "The Democratic Republic of the Congo supplies about half of world mine output of tantalum. Rwanda, Nigeria and Brazil follow. Uganda is a licensed trading jurisdiction on that corridor. The Mining and Minerals Act 2022 incorporates the ICGLR Regional Certification Mechanism. We use that geography to put a documented lot in front of a buyer: origin, permits, and chain of custody on the file.",
  },
  {
    id: "china",
    title: "For China buyers",
    body: "China is a leading importer of tantalite concentrate. Processors, capacitor-chain buyers and trading houses can work with us in Simplified Chinese. Send product form, Ta₂O₅ range if you have one, monthly volume, and destination port. FOB Kampala or CIF China is set in the written terms, with origin, licence and assay records prepared for your compliance team.",
  },
  {
    id: "due-diligence",
    title: "Documentation with the lot",
    body: "Each offer is built for a buyer who has to pass OECD 3TG, ICGLR and customer RMAP checks. The file identifies the supplier, the mine or washing site where records exist, the transport legs, and the export permits. ICGLR certificates, chain-of-custody logs, and an assay matched to the bags or drums travel with the lot. That package is the commercial product.",
  },
  {
    id: "pricing",
    title: "How tantalum is quoted",
    body: "Tantalum is industrial cargo. Price follows contained Ta₂O₅ and the contract, on written terms. Delivery is named in the same offer. Gold remains a separate line — assay-verified bars, FOB Kampala or CIF Dubai — and the planned gold refinery is a gold project. This desk is for concentrate and metal.",
  },
] as const;

export const tantalumFaqs = [
  {
    question: "How do I buy tantalum from Diamond Capital Africa?",
    answer:
      "Send your company, country, product form, monthly volume, and destination. We reply with a written quote: material, grade, quantity, price basis, and delivery. Terms are confirmed in that writing.",
  },
  {
    question: "What can I request — concentrate or metal?",
    answer:
      "Both. Most first-step lots are tantalite concentrate graded on Ta₂O₅. Capacitor and alloy users can request metal or powder. Name the form you take so we can quote to it.",
  },
  {
    question: "What documentation comes with a lot?",
    answer:
      "Origin records, Uganda mineral permits for the mineral named in the contract, assay, and chain of custody aligned with OECD 3TG and ICGLR practice. Buyers can review the file with the offer.",
  },
  {
    question: "Do you work with China buyers in Chinese?",
    answer:
      "Yes. Use the Simplified Chinese page. Send company, country, product form, monthly volume, and destination port. We quote in writing, including FOB Kampala or CIF China where agreed.",
  },
  {
    question: "How is the price set?",
    answer:
      "On contained Ta₂O₅ and the contract, in a written offer. There is no gold-style public ticker for this metal. Freight and delivery are named in the same terms.",
  },
  {
    question: "What should the first message include?",
    answer:
      "Company name, country, product form, monthly volume, destination, and the Ta₂O₅ range or certification standard you buy to. KYC documents follow once the lot is scoped.",
  },
];

export const tantalumWhatsAppText =
  "Hello, I want to request a tantalum / coltan quote. My company, country, product form, monthly volume, and destination:";

export const tantalumWhatsAppTextZh =
  "您好，我想询价钽矿/钶钽铁矿。公司、国家、产品形态、月采购量、目的地如下：";

export function tantalumWhatsAppHref(tel: string, text: string) {
  return `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export const tantalumZh = {
  eyebrow: "坎帕拉钽矿供应",
  h1: "从坎帕拉采购钽矿与钶钽铁矿",
  lede: "面向冶炼厂、贸易商和制造商的钽铌精矿或钽金属。书面报价，产地与化验文件随货。支持简体中文。",
  introTitle: "大湖地区钽矿，坎帕拉成交",
  intro:
    "钽是关键工业金属。多数货源来自大湖地区的钶钽铁矿，以含五氧化二钽（Ta₂O₅）计价的精矿成交。Diamond Capital Africa 从坎帕拉为加工企业和贸易商出具书面报价：物料、品位、数量、价格基准和交货方式一次写明。",
  highlights: [
    "钽铌精矿或钽金属，书面报价",
    "品位、数量、价格基准和交货写入合同条款",
    "经合组织3TG尽职调查、产地文件与化验随货",
    "坎帕拉窗口，对接大湖地区供应走廊",
    "中国采购商可用简体中文询价",
  ],
  enquiryTitle: "索取报价",
  enquiryBody:
    "请向 Tim 提供公司、国家、产品形态、月采购量和目的地。支持简体中文。",
  cta: "立即询价",
  whatsappCta: "WhatsApp 询价",
  statusLabel: "成交方式",
  statusBody:
    "每批货以书面报价成交：品位、数量、价格基准、交货，以及产地、许可与化验文件。合同载明的矿种对应乌干达矿产许可。",
  chinaNote:
    "中国是钽精矿的主要进口市场之一。欢迎以简体中文询价。品位、价格和交货以书面条款为准。",
  faqTitle: "常见问题",
  sections: [
    {
      id: "what-we-do",
      title: "如何采购",
      body: "请发送公司、国家、产品形态、月采购量和目的地。Diamond Capital Africa 以书面条款回复：物料、品位或化验基准、数量、价格基准和交货点。报价针对带有产地、许可和化验记录的货批。",
    },
    {
      id: "coltan-vs-tantalum",
      title: "精矿或金属",
      body: "钶钽铁矿是矿石。大多数第一手买方采购钽铌精矿，按含五氧化二钽（Ta₂O₅）计价，并同时报铌。钽金属、钽粉和加工材位于下游，一般由可通过负责任矿产保证流程（RMAP）审核的加工企业供应。请写明您采购的形态和 Ta₂O₅ 区间，我们将按该规格报价。",
    },
    {
      id: "east-africa",
      title: "为何选择坎帕拉",
      body: "刚果民主共和国约占全球钽矿产量的一半，其后是卢旺达、尼日利亚和巴西。乌干达是该走廊上的持牌贸易辖区，《2022年矿业与矿产法》已纳入大湖地区国际会议（ICGLR）区域认证机制。我们据此为买方准备可核验的货批：产地、许可与监管链。",
    },
    {
      id: "china",
      title: "面向中国采购商",
      body: "中国是钽精矿的主要进口国之一。冶炼厂、钽电容器产业链和贸易公司可用简体中文合作。请写明产品形态、Ta₂O₅ 区间、月采购量和目的港。FOB 坎帕拉或 CIF 中国在书面条款中约定，产地、许可和化验文件一并提供给贵司合规团队。",
    },
    {
      id: "due-diligence",
      title: "随货文件",
      body: "每份报价按经合组织3TG、ICGLR 和客户 RMAP 要求准备。档案载明供应商、有记录的矿山或洗矿点、运输环节和出口许可。ICGLR 证书、监管链记录、以及与袋装或桶装标识一致的化验报告随货提供。完整文件就是可成交的产品。",
    },
    {
      id: "pricing",
      title: "如何报价",
      body: "钽是工业货物，价格按含 Ta₂O₅ 和合同书面条款确定，交货方式写在同一份报价里。黄金是独立业务线。本窗口专做精矿与金属。",
    },
  ],
  faqs: [
    {
      question: "如何向 Diamond Capital Africa 采购钽矿？",
      answer:
        "请发送公司、国家、产品形态、月采购量和目的地。我们将出具书面报价：物料、品位、数量、价格基准和交货。条款以该书面文件为准。",
    },
    {
      question: "可以采购精矿还是金属？",
      answer:
        "都可以。大多数第一手货批是按 Ta₂O₅ 计价的钽铌精矿。电容器和合金用户可询价金属或钽粉。请写明形态，以便按规格报价。",
    },
    {
      question: "货批附带哪些文件？",
      answer:
        "产地记录、合同载明矿种的乌干达矿产许可、化验报告，以及符合经合组织3TG和 ICGLR 惯例的监管链。买方可随报价审阅档案。",
    },
    {
      question: "中国买家可以用中文合作吗？",
      answer:
        "可以。请使用本简体中文页面，写明公司、国家、产品形态、月采购量和目的港。我们出具书面报价，并可约定 FOB 坎帕拉或 CIF 中国。",
    },
    {
      question: "价格如何确定？",
      answer:
        "按含 Ta₂O₅ 和合同书面报价。钽没有黄金那样的公开现货行情。运费和交货写在同一条款中。",
    },
    {
      question: "第一次询价应写什么？",
      answer:
        "公司名称、国家、产品形态、月采购量、目的地，以及您采购的 Ta₂O₅ 区间或认证标准。货批范围确定后再交换合规文件。",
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
  heroTitle: "钽矿询价",
  heroLede:
    "请填写公司、国家、产品形态、月采购量和目的地。我们将以书面报价回复。",
  getInTouch: "联系方式",
  headOffice: "总部",
  whatsapp: "WhatsApp",
  whatsappCta: "用 WhatsApp 询价",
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
  submit: "提交询价",
  sending: "正在发送…",
  successTitle: "询价已收到",
  successBody: "您的编号是",
  successNote: "我们将在一个工作日内回复。",
  another: "再发一封询价",
  nameRequired: "请填写姓名",
  emailRequired: "请填写邮箱",
  emailInvalid: "请输入有效邮箱",
  companyRequired: "请填写公司",
  countryRequired: "请填写国家",
  productRequired: "请选择产品形态",
  volumeRequired: "请填写月采购量",
  destinationRequired: "请填写目的地",
  networkError: "网络错误，请重试。",
  noteTitle: "中文钽矿询价",
  noteBody:
    "填写规格后，我们将书面回复品位、数量、价格与交货。黄金采购请使用英文联系页。",
} as const;
