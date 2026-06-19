import { useState } from "react";
import { useStore } from "@/store/useStore";
import { ArrowLeft, AlertTriangle, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import type { WordingRisk } from "@/types";

const riskConfig: Record<string, { bg: string; border: string; text: string; label: string; dot: string }> = {
  high: { bg: "bg-red-500/8", border: "border-red-500/20", text: "text-red-400", label: "高风险", dot: "bg-red-500" },
  medium: { bg: "bg-amber-500/8", border: "border-amber-500/20", text: "text-amber-400", label: "中风险", dot: "bg-amber-500" },
  low: { bg: "bg-slate-500/8", border: "border-slate-500/20", text: "text-slate-400", label: "低风险", dot: "bg-slate-500" },
};

function RiskCard({ risk }: { risk: WordingRisk }) {
  const [expanded, setExpanded] = useState(false);
  const config = riskConfig[risk.riskLevel];

  return (
    <div className={`rounded-lg ${config.bg} border ${config.border} overflow-hidden`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2.5 p-3 text-left"
      >
        <div className={`w-1.5 h-1.5 rounded-full ${config.dot} flex-shrink-0`} />
        <span className="text-sm font-medium text-[#C8D3E3]">「{risk.originalWord}」</span>
        <span className={`text-[9px] px-1.5 py-0.5 rounded ${config.bg} ${config.text}`}>{config.label}</span>
        <div className="flex-1" />
        {expanded ? (
          <ChevronUp size={12} className="text-[#5A6B82]" />
        ) : (
          <ChevronDown size={12} className="text-[#5A6B82]" />
        )}
      </button>

      {expanded && (
        <div className="px-3 pb-3 flex flex-col gap-2">
          <div className="flex items-start gap-2 p-2 rounded-md bg-[#0A1628]/60">
            <AlertTriangle size={12} className="text-[#E85D4A] mt-0.5 flex-shrink-0" />
            <p className="text-[10px] text-[#8B9AB5] leading-relaxed">{risk.reason}</p>
          </div>

          <div className="flex items-start gap-2 p-2 rounded-md bg-[#2ECC71]/5 border border-[#2ECC71]/10">
            <Lightbulb size={12} className="text-[#2ECC71] mt-0.5 flex-shrink-0" />
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-[#5A6B82]">建议替换为</span>
              <div className="flex flex-wrap gap-1">
                {risk.suggestions.map((s, i) => (
                  <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-[#2ECC71]/10 text-[#2ECC71] border border-[#2ECC71]/20">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WordingRiskPanel() {
  const setActivePanel = useStore((s) => s.setActivePanel);
  const wordingRisks = useStore((s) => s.wordingRisks);
  const articleText = useStore((s) => s.articleText);

  const riskWords = wordingRisks.map((r) => r.originalWord);
  const highlightedText = articleText.split("").map((char, i) => {
    for (const risk of wordingRisks) {
      if (i >= risk.position.start && i < risk.position.end) {
        const config = riskConfig[risk.riskLevel];
        return (
          <span key={i} className={`${config.text} underline decoration-wavy decoration-current underline-offset-4 font-medium`}>
            {char}
          </span>
        );
      }
    }
    return <span key={i}>{char}</span>;
  });

  const highCount = wordingRisks.filter((w) => w.riskLevel === "high").length;
  const mediumCount = wordingRisks.filter((w) => w.riskLevel === "medium").length;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <button
          onClick={() => setActivePanel("main")}
          className="w-6 h-6 rounded flex items-center justify-center hover:bg-[#1A2B45] transition-colors"
        >
          <ArrowLeft size={14} className="text-[#8B9AB5]" />
        </button>
        <span className="text-sm font-medium text-[#C8D3E3]">措辞风险提示</span>
      </div>

      <div className="rounded-lg bg-[#0F1E33] border border-[#1A2B45] p-3">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] text-[#5A6B82]">原文标注</span>
          <div className="flex-1 h-px bg-[#1A2B45]" />
        </div>
        <p className="text-[11px] text-[#8B9AB5] leading-loose tracking-wide">
          {highlightedText}
        </p>
        <div className="flex items-center gap-3 mt-2 pt-2 border-t border-[#1A2B45]">
          {riskWords.map((w, i) => {
            const risk = wordingRisks.find((r) => r.originalWord === w);
            if (!risk) return null;
            const config = riskConfig[risk.riskLevel];
            return (
              <span key={i} className={`text-[9px] ${config.text}`}>
                <span className="inline-block w-1.5 h-1.5 rounded-full mr-1" style={{ backgroundColor: risk.riskLevel === "high" ? "#E85D4A" : risk.riskLevel === "medium" ? "#E8A838" : "#6B7A90" }} />
                {w}
              </span>
            );
          })}
        </div>
      </div>

      {highCount + mediumCount > 0 && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#E85D4A]/8 border border-[#E85D4A]/20">
          <AlertTriangle size={14} className="text-[#E85D4A]" />
          <span className="text-[11px] text-[#E85D4A]">
            发现 {highCount} 个高风险词 + {mediumCount} 个中风险词，建议修改后再发布
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {wordingRisks.map((risk, i) => (
          <RiskCard key={i} risk={risk} />
        ))}
      </div>
    </div>
  );
}
