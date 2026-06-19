import type {
  IdentifiedCompany,
  DisputeWord,
  SentimentOverview,
  SourceTrace,
  AnnouncementMatch,
  WordingRisk,
} from "@/types";
import { articleText } from "./articleData";

export const allCompanies: IdentifiedCompany[] = [
  { name: "星河智联", stockCode: "002481", exchange: "深交所", industry: "人工智能" },
  { name: "鸿远新材", stockCode: "688021", exchange: "上交所科创板", industry: "新材料" },
  { name: "华通能源", stockCode: "600823", exchange: "上交所", industry: "新能源" },
  { name: "海川医药", stockCode: "300756", exchange: "深交所创业板", industry: "生物医药" },
  { name: "盛达半导体", stockCode: "688198", exchange: "上交所科创板", industry: "半导体" },
];

export const riskWordLibrary = [
  { word: "被曝", category: "unverified" as const, riskLevel: "high" as const, suggestions: ["经核实", "据了解", "公开信息显示"], reason: "「被曝」暗示未经证实的信息，可能误导读者认为事件确凿，建议使用经核实的表述或标注信息来源" },
  { word: "或将", category: "speculation" as const, riskLevel: "medium" as const, suggestions: ["正在评估", "可能考虑", "据悉在探讨"], reason: "「或将」属于推测性用语，若消息未经官方确认，易被解读为确定性的信号" },
  { word: "疑似", category: "unverified" as const, riskLevel: "high" as const, suggestions: ["有报道称", "市场传闻称", "待核实信息显示"], reason: "「疑似」带有暗示性判断，可能引导读者形成未经验证的结论，影响报道客观性" },
  { word: "暴雷", category: "negative" as const, riskLevel: "high" as const, suggestions: ["出现风险", "面临困难", "发生异常"], reason: "「暴雷」属于强烈负面表述，可能放大事件风险程度，造成市场恐慌情绪" },
  { word: "传闻", category: "speculation" as const, riskLevel: "medium" as const, suggestions: ["市场消息", "未经证实的信息", "媒体报道"], reason: "「传闻」未标注来源可靠性，建议明确信息来源或标注未经证实" },
  { word: "据称", category: "unverified" as const, riskLevel: "medium" as const, suggestions: ["据公开资料", "据报道", "有信息显示"], reason: "「据称」来源模糊，缺乏可追溯性，建议替换为可追溯的具体信息来源" },
  { word: "可能", category: "speculation" as const, riskLevel: "low" as const, suggestions: ["存在…的可能性", "有…的迹象", "不排除"], reason: "「可能」表述过于笼统，建议补充概率判断依据或使用更精确的限定词" },
];

function generateHeatTrend(baseScores: number[]): { date: string; score: number }[] {
  const trend: { date: string; score: number }[] = [];
  const base = new Date("2026-06-12");
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(d.getDate() + i);
    trend.push({
      date: `${d.getMonth() + 1}/${d.getDate()}`,
      score: baseScores[i],
    });
  }
  return trend;
}

export const sentimentOverviews: Record<string, SentimentOverview> = {
  "002481": {
    company: "星河智联",
    heatTrend: generateHeatTrend([42, 38, 55, 72, 68, 81, 63]),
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
    heatTrend: generateHeatTrend([28, 31, 35, 42, 58, 67, 73]),
    topSentiments: [
      { title: "鸿远新材碳纤维产线投产，产能翻倍", source: "上海证券报", sentiment: "positive", date: "2026-06-18" },
      { title: "鸿远新材疑似环保违规，当地环保部门已介入", source: "界面新闻", sentiment: "negative", date: "2026-06-17" },
      { title: "鸿远新材或面临大额环保罚款", source: "每日经济新闻", sentiment: "negative", date: "2026-06-17" },
      { title: "鸿远新材获军工订单，市场预期提升", source: "中证网", sentiment: "positive", date: "2026-06-15" },
      { title: "鸿远新材未回应环保违规传闻", source: "证券日报", sentiment: "neutral", date: "2026-06-16" },
    ],
  },
  "600823": {
    company: "华通能源",
    heatTrend: generateHeatTrend([15, 18, 22, 28, 45, 62, 58]),
    topSentiments: [
      { title: "华通能源疑似存在控股股东资金占用问题", source: "21世纪经济报道", sentiment: "negative", date: "2026-06-18" },
      { title: "华通能源或将被监管部门立案调查", source: "财联社", sentiment: "negative", date: "2026-06-17" },
      { title: "华通能源债券价格大跌，信用评级遭下调", source: "第一财经", sentiment: "negative", date: "2026-06-17" },
      { title: "华通能源控股股东股权质押比例超80%", source: "中国证券报", sentiment: "neutral", date: "2026-06-16" },
      { title: "华通能源去年净利润同比下滑23%", source: "证券时报", sentiment: "negative", date: "2026-06-14" },
    ],
  },
};

export const sourceTracesMap: Record<string, SourceTrace[]> = {
  "002481": [
    {
      id: "xh-s1",
      title: "独家：星河智联子公司财务异常，多笔款项流向不明",
      channel: "21世纪经济报道",
      channelIcon: "newspaper",
      publishTime: "2026-06-17 09:32",
      isOriginal: true,
      similarity: 100,
      isRepost: false,
      children: [
        {
          id: "xh-s1-1",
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
          id: "xh-s1-2",
          title: "星河智联财务暴雷？公司紧急回应",
          channel: "自媒体/财经观察",
          channelIcon: "share",
          publishTime: "2026-06-17 11:40",
          isOriginal: false,
          similarity: 72,
          isRepost: true,
          children: [],
        },
      ],
    },
    {
      id: "xh-s2",
      title: "星河智联或将收购海外AI实验室，估值超20亿",
      channel: "自媒体/科技前沿",
      channelIcon: "globe",
      publishTime: "2026-06-16 20:05",
      isOriginal: true,
      similarity: 100,
      isRepost: false,
      children: [
        {
          id: "xh-s2-1",
          title: "传星河智联拟海外并购，AI版图再扩张",
          channel: "36氪",
          channelIcon: "copy",
          publishTime: "2026-06-16 21:30",
          isOriginal: false,
          similarity: 78,
          isRepost: true,
          children: [],
        },
      ],
    },
  ],
  "688021": [
    {
      id: "hy-s1",
      title: "独家：鸿远新材环保违规，产线未验收即投产",
      channel: "界面新闻",
      channelIcon: "newspaper",
      publishTime: "2026-06-17 08:45",
      isOriginal: true,
      similarity: 100,
      isRepost: false,
      children: [
        {
          id: "hy-s1-1",
          title: "鸿远新材疑似环保违规，当地环保部门已介入",
          channel: "每日经济新闻",
          channelIcon: "copy",
          publishTime: "2026-06-17 09:20",
          isOriginal: false,
          similarity: 91,
          isRepost: true,
          children: [],
        },
        {
          id: "hy-s1-2",
          title: "鸿远新材被曝偷排废水，周边居民反映强烈",
          channel: "澎湃新闻",
          channelIcon: "copy",
          publishTime: "2026-06-17 10:05",
          isOriginal: false,
          similarity: 83,
          isRepost: true,
          children: [],
        },
      ],
    },
    {
      id: "hy-s2",
      title: "鸿远新材或面临大额环保罚款",
      channel: "财经网",
      channelIcon: "globe",
      publishTime: "2026-06-17 11:30",
      isOriginal: true,
      similarity: 100,
      isRepost: false,
      children: [],
    },
  ],
  "600823": [
    {
      id: "ht-s1",
      title: "华通能源疑似存在控股股东资金占用问题",
      channel: "21世纪经济报道",
      channelIcon: "newspaper",
      publishTime: "2026-06-18 07:50",
      isOriginal: true,
      similarity: 100,
      isRepost: false,
      children: [
        {
          id: "ht-s1-1",
          title: "华通能源或将被监管部门立案调查",
          channel: "财联社",
          channelIcon: "copy",
          publishTime: "2026-06-18 08:30",
          isOriginal: false,
          similarity: 85,
          isRepost: true,
          children: [],
        },
        {
          id: "ht-s1-2",
          title: "华通能源暴雷风险上升，债券价格大跌",
          channel: "第一财经",
          channelIcon: "share",
          publishTime: "2026-06-18 09:15",
          isOriginal: false,
          similarity: 78,
          isRepost: true,
          children: [],
        },
      ],
    },
  ],
};

export const announcementsMap: Record<string, AnnouncementMatch[]> = {
  "002481": [
    {
      id: "xh-a1",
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
      id: "xh-a2",
      type: "regulatory_inquiry",
      title: "深交所关于对星河智联的问询函",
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
      id: "xh-a3",
      type: "interactive_reply",
      title: "星河智联投资者互动平台回复",
      date: "2026-06-17",
      summary: "关于收购海外AI实验室的传闻，公司目前没有应披露而未披露的重大事项，请以公司公告为准。",
      matchScore: 75,
      matchedClaims: [
        {
          articleClaim: "星河智联或将收购海外AI实验室",
          officialStatement: "目前没有应披露而未披露的重大事项",
          consistent: false,
        },
      ],
    },
  ],
  "688021": [
    {
      id: "hy-a1",
      type: "company_announcement",
      title: "鸿远新材：关于环保情况的说明公告",
      date: "2026-06-18",
      summary: "公司注意到有关环保问题的媒体报道，正在核实相关情况。公司一直严格遵守环保法规，产线均已通过环保验收。",
      matchScore: 82,
      matchedClaims: [
        {
          articleClaim: "鸿远新材疑似环保违规，产线未验收即投产",
          officialStatement: "产线均已通过环保验收，正在核实相关情况",
          consistent: false,
        },
      ],
    },
    {
      id: "hy-a2",
      type: "interactive_reply",
      title: "鸿远新材投资者互动平台回复",
      date: "2026-06-18",
      summary: "关于环保罚款的传闻，公司未收到相关处罚通知，生产经营一切正常。",
      matchScore: 78,
      matchedClaims: [
        {
          articleClaim: "鸿远新材或将面临大额罚款",
          officialStatement: "未收到相关处罚通知，生产经营一切正常",
          consistent: false,
        },
      ],
    },
    {
      id: "hy-a3",
      type: "company_announcement",
      title: "鸿远新材：碳纤维产线投产进展公告",
      date: "2026-06-15",
      summary: "公司第二条碳纤维产线已完成调试并正式投产，产能较一期提升120%。",
      matchScore: 70,
      matchedClaims: [
        {
          articleClaim: "可能影响其正在推进的碳纤维产线项目",
          officialStatement: "第二条碳纤维产线已完成调试并正式投产",
          consistent: false,
        },
      ],
    },
  ],
  "600823": [
    {
      id: "ht-a1",
      type: "company_announcement",
      title: "华通能源：关于媒体报道的澄清公告",
      date: "2026-06-18",
      summary: "公司注意到有关控股股东资金占用的报道，目前正在核实相关情况。控股股东承诺不存在非经营性资金占用情形。",
      matchScore: 85,
      matchedClaims: [
        {
          articleClaim: "华通能源疑似存在控股股东资金占用问题",
          officialStatement: "控股股东承诺不存在非经营性资金占用情形",
          consistent: false,
        },
      ],
    },
    {
      id: "ht-a2",
      type: "regulatory_inquiry",
      title: "上交所监管工作函",
      date: "2026-06-18",
      summary: "要求公司就媒体报道的资金占用问题进行全面核查并披露，同时核实公司债券兑付风险。",
      matchScore: 80,
      matchedClaims: [
        {
          articleClaim: "华通能源或将被监管部门立案调查",
          officialStatement: "要求公司就媒体报道的资金占用问题进行全面核查",
          consistent: false,
        },
      ],
    },
    {
      id: "ht-a3",
      type: "company_announcement",
      title: "华通能源：关于公司债券兑付情况的公告",
      date: "2026-06-17",
      summary: "公司目前资金充裕，债券兑付不存在风险，将于到期日按时足额兑付。",
      matchScore: 72,
      matchedClaims: [
        {
          articleClaim: "可能引发连锁反应，影响公司债券兑付",
          officialStatement: "目前资金充裕，债券兑付不存在风险",
          consistent: false,
        },
      ],
    },
  ],
};

export function identifyCompaniesFromText(text: string): IdentifiedCompany[] {
  const found: IdentifiedCompany[] = [];
  for (const company of allCompanies) {
    if (text.includes(company.name) || text.includes(company.stockCode)) {
      found.push(company);
    }
  }
  return found;
}

export function identifyDisputeWordsFromText(text: string): DisputeWord[] {
  const counts: Record<string, number> = {};
  for (const item of riskWordLibrary) {
    const regex = new RegExp(item.word, "g");
    const matches = text.match(regex);
    if (matches && matches.length > 0) {
      counts[item.word] = matches.length;
    }
  }
  return Object.entries(counts).map(([word, count]) => {
    const libItem = riskWordLibrary.find((r) => r.word === word)!;
    return {
      word,
      category: libItem.category,
      count,
    };
  });
}

export function identifyWordingRisksFromText(text: string): WordingRisk[] {
  const risks: WordingRisk[] = [];
  for (const item of riskWordLibrary) {
    const regex = new RegExp(item.word, "g");
    let match;
    while ((match = regex.exec(text)) !== null) {
      risks.push({
        originalWord: item.word,
        riskLevel: item.riskLevel,
        suggestions: [...item.suggestions],
        reason: item.reason,
        position: {
          start: match.index,
          end: match.index + item.word.length,
        },
      });
    }
  }
  return risks.sort((a, b) => a.position.start - b.position.start);
}
