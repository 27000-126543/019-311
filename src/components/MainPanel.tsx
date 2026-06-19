import { useStore } from "@/store/useStore";
import { Building2, FileText, AlertTriangle, BarChart3, TrendingUp, Shield } from "lucide-react";

function HeatChart() {
  const sentimentOverview = useStore((s) => s.sentimentOverview);

  if (!sentimentOverview) return null;

  const trend = sentimentOverview.heatTrend;
  const maxScore = Math.max(...trend.map((t) => t.score));
  const chartH = 48;
  const chartW = 280;
  const padX = 8;
  const padY = 4;
  const stepX = (chartW - padX * 2) / (trend.length - 1);

  const points = trend.map((p, i) => ({
    x: padX + i * stepX,
    y: padY + chartH - (p.score / maxScore) * (chartH - padY * 2),
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaD = pathD + ` L ${points[points.length - 1].x} ${chartH} L ${points[0].x} ${chartH} Z`;

  return (
    <svg width="100%" height={chartH + 16} viewBox={`0 0 ${chartW} ${chartH + 16}`} className="overflow-visible">
      <defs>
        <linearGradient id="heatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8A838" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#E8A838" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#heatGrad)" />
      <path d={pathD} fill="none" stroke="#E8A838" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="3" fill="#0A1628" stroke="#E8A838" strokeWidth="1.5" />
          <text x={p.x} y={chartH + 12} textAnchor="middle" fill="#6B7A90" fontSize="8" fontFamily="JetBrains Mono, monospace">
            {trend[i].date}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SentimentBadge({ sentiment }: { sentiment: "positive" | "neutral" | "negative" }) {
  const config = {
    positive: { bg: "bg-emerald-500/15", text: "text-emerald-400", label: "正面" },
    neutral: { bg: "bg-slate-400/15", text: "text-slate-300", label: "中性" },
    negative: { bg: "bg-red-500/15", text: "text-red-400", label: "负面" },
  };
  const c = config[sentiment];
  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${c.bg} ${c.text}`}>
      {c.label}
    </span>
  );
}

export default function MainPanel() {
  const companies = useStore((s) => s.companies);
  const disputeWords = useStore((s) => s.disputeWords);
  const selectedCompany = useStore((s) => s.selectedCompany);
  const sentimentOverview = useStore((s) => s.sentimentOverview);
  const selectCompany = useStore((s) => s.selectCompany);
  const setActivePanel = useStore((s) => s.setActivePanel);
  const wordingRisks = useStore((s) => s.wordingRisks);

  const riskCounts = {
    high: wordingRisks.filter((w) => w.riskLevel === "high").length,
    medium: wordingRisks.filter((w) => w.riskLevel === "medium").length,
    low: wordingRisks.filter((w) => w.riskLevel === "low").length,
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg bg-[#0F1E33] border border-[#1A2B45] p-3">
        <div className="flex items-center gap-2 mb-3">
          <Building2 size={14} className="text-[#E8A838]" />
          <span className="text-xs font-medium text-[#8B9AB5]">识别结果</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {companies.map((c) => (
            <button
              key={c.stockCode}
              onClick={() => selectCompany(c)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs transition-all ${
                selectedCompany?.stockCode === c.stockCode
                  ? "bg-[#E8A838]/20 text-[#E8A838] border border-[#E8A838]/30"
                  : "bg-[#162440] text-[#8B9AB5] border border-transparent hover:bg-[#1A2B45]"
              }`}
            >
              <span className="font-medium">{c.name}</span>
              <span className="text-[10px] opacity-70 font-mono">{c.stockCode}</span>
            </button>
          ))}
        </div>
        {disputeWords.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {disputeWords.map((w, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] ${
                  w.category === "negative"
                    ? "bg-red-500/15 text-red-400"
                    : w.category === "unverified"
                    ? "bg-amber-500/15 text-amber-400"
                    : "bg-slate-500/15 text-slate-400"
                }`}
              >
                {w.word}
                {w.count > 1 && <span className="opacity-60">×{w.count}</span>}
              </span>
            ))}
          </div>
        )}
      </div>

      {selectedCompany && sentimentOverview && (
        <div className="rounded-lg bg-[#0F1E33] border border-[#1A2B45] p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <BarChart3 size={14} className="text-[#E8A838]" />
              <span className="text-xs font-medium text-[#8B9AB5]">近7天舆情概览</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp size={12} className="text-[#E8A838]" />
              <span className="text-sm font-mono font-bold text-[#E8A838]">
                {sentimentOverview.heatTrend[sentimentOverview.heatTrend.length - 1].score}
              </span>
            </div>
          </div>

          <div className="mb-3 px-1">
            <HeatChart />
          </div>

          <div className="flex flex-col gap-1.5">
            {sentimentOverview.topSentiments.map((item, i) => (
              <div key={i} className="flex items-start gap-2 p-2 rounded-md bg-[#0A1628]/60 hover:bg-[#162440] transition-colors">
                <div className="mt-0.5 flex-shrink-0">
                  <SentimentBadge sentiment={item.sentiment} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-[#C8D3E3] leading-relaxed line-clamp-2">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[9px] text-[#5A6B82]">{item.source}</span>
                    <span className="text-[9px] text-[#3D4F66]">·</span>
                    <span className="text-[9px] text-[#5A6B82] font-mono">{item.date.slice(5)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-lg bg-[#0F1E33] border border-[#1A2B45] p-3">
        <div className="flex items-center gap-2 mb-3">
          <Shield size={14} className="text-[#E8A838]" />
          <span className="text-xs font-medium text-[#8B9AB5]">核查工具</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setActivePanel("source")}
            className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-[#0A1628] border border-[#1A2B45] hover:border-[#E8A838]/40 hover:bg-[#162440] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-[#E8A838]/10 flex items-center justify-center group-hover:bg-[#E8A838]/20 transition-colors">
              <FileText size={14} className="text-[#E8A838]" />
            </div>
            <span className="text-[10px] text-[#8B9AB5] group-hover:text-[#C8D3E3] transition-colors">同源追溯</span>
          </button>
          <button
            onClick={() => setActivePanel("announcement")}
            className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-[#0A1628] border border-[#1A2B45] hover:border-[#E8A838]/40 hover:bg-[#162440] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-[#3B82F6]/10 flex items-center justify-center group-hover:bg-[#3B82F6]/20 transition-colors">
              <Building2 size={14} className="text-[#3B82F6]" />
            </div>
            <span className="text-[10px] text-[#8B9AB5] group-hover:text-[#C8D3E3] transition-colors">公告对照</span>
          </button>
          <button
            onClick={() => setActivePanel("wording")}
            className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-[#0A1628] border border-[#1A2B45] hover:border-[#E8A838]/40 hover:bg-[#162440] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-[#E85D4A]/10 flex items-center justify-center group-hover:bg-[#E85D4A]/20 transition-colors">
              <AlertTriangle size={14} className="text-[#E85D4A]" />
            </div>
            <span className="text-[10px] text-[#8B9AB5] group-hover:text-[#C8D3E3] transition-colors">措辞提示</span>
            {riskCounts.high + riskCounts.medium > 0 && (
              <span className="text-[9px] text-[#E85D4A] font-mono">{riskCounts.high + riskCounts.medium}项风险</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
