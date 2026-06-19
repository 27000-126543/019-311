import type {
  IdentifiedCompany,
  DisputeWord,
  SentimentOverview,
  SourceTrace,
  AnnouncementMatch,
  WordingRisk,
} from "@/types";

export const mockCompanies: IdentifiedCompany[] = [
  { name: "星河智联", stockCode: "002481", exchange: "深交所", industry: "人工智能" },
  { name: "鸿远新材", stockCode: "688021", exchange: "上交所科创板", industry: "新材料" },
  { name: "华通能源", stockCode: "600823", exchange: "上交所", industry: "新能源" },
  { name: "海川医药", stockCode: "300756", exchange: "深交所创业板", industry: "生物医药" },
  { name: "盛达半导体", stockCode: "688198", exchange: "上交所科创板", industry: "半导体" },
];

export const mockDisputeWords: DisputeWord[] = [
  { word: "被曝", category: "unverified", count: 3 },
  { word: "或将", category: "speculation", count: 2 },
  { word: "疑似", category: "unverified", count: 2 },
  { word: "暴雷", category: "negative", count: 1 },
  { word: "传闻", category: "speculation", count: 2 },
  { word: "据称", category: "unverified", count: 1 },
  { word: "可能", category: "speculation", count: 1 },
];

function generateHeatTrend(): { date: string; score: number }[] {
  const trend: { date: string; score: number }[] = [];
  const base = new Date("2026-06-12");
  const scores = [42, 38, 55, 72, 68, 81, 63];
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(d.getDate() + i);
    trend.push({
      date: `${d.getMonth() + 1}/${d.getDate()}`,
      score: scores[i],
    });
  }
  return trend;
}

export const mockSentimentOverview: Record<string, SentimentOverview> = {
  "002481": {
    company: "星河智联",
    heatTrend: generateHeatTrend(),
    topSentiments: [
      { title: "星河智联AI大模型获重大突破，商业化落地提速", source: "财联社", sentiment: "positive", date: "2026-06-18" },
      { title: "星河智联子公司被曝财务异常，深交所下发问询函", source: "21世纪经济报道", sentiment: "negative", date: "2026-06-17" },
      { title: "星河智联回应市场传闻：经营一切正常", source: "中国证券报", sentiment: "neutral", date: "2026-06-17" },
      { title: "星河智联或将收购海外AI实验室", source: "自媒体/科技前沿", sentiment: "neutral", date: "2026-06-16" },
      { title: "机构调研：星河智联订单量环比增长35%", source: "证券时报", sentiment: "positive", date: "2026-06-15" },
    ],
  },
  "688021": {
    company: "鸿远新材",
    heatTrend: generateHeatTrend().map((p, i) => ({ ...p, score: p.score - 10 + i * 2 })),
    topSentiments: [
      { title: "鸿远新材碳纤维产线投产，产能翻倍", source: "上海证券报", sentiment: "positive", date: "2026-06-18" },
      { title: "鸿远新材疑似环保违规，当地环保部门已介入", source: "界面新闻", sentiment: "negative", date: "2026-06-16" },
      { title: "鸿远新材获军工订单，市场预期提升", source: "中证网", sentiment: "positive", date: "2026-06-15" },
    ],
  },
};

export const mockSourceTraces: SourceTrace[] = [
  {
    id: "s1",
    title: "独家：星河智联子公司财务异常，多笔款项流向不明",
    channel: "21世纪经济报道",
    channelIcon: "newspaper",
    publishTime: "2026-06-17 09:32",
    isOriginal: true,
    similarity: 100,
    isRepost: false,
    children: [
      {
        id: "s1-1",
        title: "星河智联子公司被曝财务异常，深交所下发问询函",
        channel: "每日经济新闻",
        channelIcon: "copy",
        publishTime: "2026-06-17 10:15",
        isOriginal: false,
        similarity: 87,
        isRepost: true,
        children: [],
      },
      {
        id: "s1-2",
        title: "星河智联财务暴雷？公司紧急回应",
        channel: "自媒体/财经观察",
        channelIcon: "share",
        publishTime: "2026-06-17 11:40",
        isOriginal: false,
        similarity: 72,
        isRepost: true,
        children: [],
      },
      {
        id: "s1-3",
        title: "星河智联子公司疑现资金挪用，监管已介入调查",
        channel: "搜狐财经",
        channelIcon: "copy",
        publishTime: "2026-06-17 14:08",
        isOriginal: false,
        similarity: 65,
        isRepost: true,
        children: [],
      },
    ],
  },
  {
    id: "s2",
    title: "星河智联或将收购海外AI实验室，估值超20亿",
    channel: "自媒体/科技前沿",
    channelIcon: "globe",
    publishTime: "2026-06-16 20:05",
    isOriginal: true,
    similarity: 100,
    isRepost: false,
    children: [
      {
        id: "s2-1",
        title: "传星河智联拟海外并购，AI版图再扩张",
        channel: "36氪",
        channelIcon: "copy",
        publishTime: "2026-06-16 21:30",
        isOriginal: false,
        similarity: 78,
        isRepost: true,
        children: [],
      },
      {
        id: "s2-2",
        title: "星河智联收购传闻再起，公司未予置评",
        channel: "财联社",
        channelIcon: "newspaper",
        publishTime: "2026-06-17 08:00",
        isOriginal: false,
        similarity: 60,
        isRepost: false,
        children: [],
      },
    ],
  },
];

export const mockAnnouncements: AnnouncementMatch[] = [
  {
    id: "a1",
    type: "company_announcement",
    title: "星河智联：关于对子公司财务情况的说明公告",
    date: "2026-06-17",
    summary: "公司就子公司星河数据近期财务事项做出说明，确认所有款项用途合规，不存在资金挪用情况。已聘请独立审计机构进行专项审计。",
    matchScore: 92,
    matchedClaims: [
      {
        articleClaim: "子公司被曝财务异常，多笔款项流向不明",
        officialStatement: "所有款项用途合规，不存在资金挪用情况",
        consistent: false,
      },
    ],
  },
  {
    id: "a2",
    type: "regulatory_inquiry",
    title: "深交所关于对星河智联的问询函（公司部问询〔2026〕第128号）",
    date: "2026-06-17",
    summary: "要求公司就子公司财务情况、关联交易、资金流向等问题进行说明，并在5个交易日内回复。",
    matchScore: 88,
    matchedClaims: [
      {
        articleClaim: "深交所下发问询函",
        officialStatement: "要求就子公司财务情况、关联交易、资金流向等问题进行说明",
        consistent: true,
      },
    ],
  },
  {
    id: "a3",
    type: "interactive_reply",
    title: "星河智联投资者互动平台回复",
    date: "2026-06-17",
    summary: "公司回应投资者提问：关于收购海外AI实验室的传闻，公司目前没有应披露而未披露的重大事项，请以公司公告为准。",
    matchScore: 75,
    matchedClaims: [
      {
        articleClaim: "星河智联或将收购海外AI实验室",
        officialStatement: "目前没有应披露而未披露的重大事项",
        consistent: false,
      },
    ],
  },
  {
    id: "a4",
    type: "company_announcement",
    title: "星河智联：AI大模型产品商业化进展自愿性披露公告",
    date: "2026-06-18",
    summary: '公司AI大模型"星河-3"已在金融、医疗、教育三个行业实现商业化落地，累计签约合同金额超过3亿元。',
    matchScore: 70,
    matchedClaims: [
      {
        articleClaim: "AI大模型获重大突破，商业化落地提速",
        officialStatement: "已在金融、医疗、教育三个行业实现商业化落地",
        consistent: true,
      },
    ],
  },
];

export const mockWordingRisks: WordingRisk[] = [
  {
    originalWord: "被曝",
    riskLevel: "high",
    suggestions: ["经核实", "据了解", "公开信息显示"],
    reason: "「被曝」暗示未经证实的信息，可能误导读者认为事件确凿，建议使用经核实的表述或标注信息来源",
    position: { start: 0, end: 2 },
  },
  {
    originalWord: "或将",
    riskLevel: "medium",
    suggestions: ["正在评估", "可能考虑", "据悉在探讨"],
    reason: "「或将」属于推测性用语，若消息未经官方确认，易被解读为确定性的收购信号",
    position: { start: 3, end: 5 },
  },
  {
    originalWord: "疑似",
    riskLevel: "high",
    suggestions: ["有报道称", "市场传闻称", "待核实信息显示"],
    reason: "「疑似」带有暗示性判断，可能引导读者形成未经验证的结论，影响报道客观性",
    position: { start: 6, end: 8 },
  },
  {
    originalWord: "暴雷",
    riskLevel: "high",
    suggestions: ["出现风险", "面临困难", "发生异常"],
    reason: "「暴雷」属于强烈负面表述，可能放大事件风险程度，造成市场恐慌情绪",
    position: { start: 9, end: 11 },
  },
  {
    originalWord: "传闻",
    riskLevel: "medium",
    suggestions: ["市场消息", "未经证实的信息", "媒体报道"],
    reason: "「传闻」未标注来源可靠性，建议明确信息来源或标注未经证实",
    position: { start: 12, end: 14 },
  },
  {
    originalWord: "据称",
    riskLevel: "medium",
    suggestions: ["据公开资料", "据报道", "有信息显示"],
    reason: "「据称」来源模糊，缺乏可追溯性，建议替换为可追溯的具体信息来源",
    position: { start: 15, end: 17 },
  },
  {
    originalWord: "可能",
    riskLevel: "low",
    suggestions: ["存在…的可能性", "有…的迹象", "不排除"],
    reason: "「可能」表述过于笼统，建议补充概率判断依据或使用更精确的限定词",
    position: { start: 18, end: 20 },
  },
];

export const mockArticleText = `星河智联子公司被曝财务异常，多笔款项流向不明。据称，该公司或将面临监管调查。有市场传闻称，星河智联疑似存在关联交易问题，公司暴雷风险加大。可能影响其在AI领域的布局。`;
