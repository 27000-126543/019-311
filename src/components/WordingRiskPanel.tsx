import { useState, useMemo } from "react";
import { useStore } from "@/store/useStore";
import { ArrowLeft, AlertTriangle, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import type { WordingRisk } from "@/types";

const riskConfig: Record<string, { bg: string; border: string; text: string; label: string; dot: string; color: string }> = {
  high: { bg: "bg-red-500/8", border: "border-red-500/20", text: "text-red-400", label: "高风险", dot: "bg-red-500", color: "#E85D4A" },
  medium: { bg: "bg-amber-500/8", border: "border-amber-500/20", text: "text-amber-400", label: "中风险", dot: "bg-amber-500", color: "#E8A838" },
  low: { bg: "bg-slate-500/8", border: "border-slate-500/20", text: "text-slate-400", label: "低风险", dot: "bg-slate-500", color: "#6B7A90" },
};

interface RiskCardProps {
  risk: WordingRisk;
  index: number;
  totalOccurrences: number;
  isActive: boolean;
  onToggle: () => void;
}

function RiskCard({ risk, index, totalOccurrences, isActive, onToggle }: RiskCardProps) {
  const config = riskConfig[risk.riskLevel];
  const occurrenceLabel = totalOccurrences > 1 ? `（第 ${index} 次出现）` : "";

  return (
    <div className={`rounded-lg ${config.bg} border ${isActive ? `${config.border} ring-1 ring-offset-1 ring-offset-[#0A1628]` : "border-transparent"} transition-all overflow-hidden`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-2.5 p-3 text-left"
      >
        <div className={`w-1.5 h-1.5 rounded-full ${config.dot} flex-shrink-0`} />
        <span className="text-sm font-medium text-[#C8D3E3]">「{risk.originalWord}」</span>
        <span className="text-[9px] text-[#5A6B82]">{occurrenceLabel}</span>
        <span className={`text-[9px] px-1.5 py-0.5 rounded ${config.bg} ${config.text} font-medium`}>{config.label}</span>
        <div className="flex-1" />
        {isActive ? (
          <ChevronUp size={12} className="text-[#5A6B82]" />
        ) : (
          <ChevronDown size={12} className="text-[#5A6B82]" />
        )}
      </button>

      {isActive && (
        <div className="px-3 pb-3 flex flex-col gap-2 animate-in fade-in duration-150">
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

function buildHighlightedText(text: string, risks: WordingRisk[], activeRiskIdx: number | null) {
  if (!text) return null;

  const segments: { text: string; risk: WordingRisk | null; riskIdx: number | null }[] = [];
  let lastEnd = 0;

  const sortedRisks = [...risks].sort((a, b) => a.position.start - b.position.start);

  for (let i = 0; i < sortedRisks.length; i++) {
    const risk = sortedRisks[i];
    const originalIdx = risks.indexOf(risk);

    if (risk.position.start > lastEnd) {
      segments.push({
        text: text.slice(lastEnd, risk.position.start),
        risk: null,
        riskIdx: null,
      });
    }

    segments.push({
      text: text.slice(risk.position.start, risk.position.end),
      risk: risk,
      riskIdx: originalIdx,
    });

    lastEnd = risk.position.end;
  }

  if (lastEnd < text.length) {
    segments.push({
      text: text.slice(lastEnd),
      risk: null,
      riskIdx: null,
    });
  }

  return segments.map((seg, i) => {
    if (!seg.risk || seg.riskIdx === null) {
      return <span key={i}>{seg.text}</span>;
    }

    const config = riskConfig[seg.risk.riskLevel];
    const isActive = activeRiskIdx === seg.riskIdx;

    return (
      <span
        key={i}
        className={`${config.text} font-medium transition-all ${isActive ? "bg-opacity-20 px-0.5 rounded" : ""}`}
        style={{
          textDecoration: "underline",
          textDecorationStyle: "wavy",
          textDecorationColor: config.color,
          textDecorationThickness: "1.5px",
          textUnderlineOffset: "3px",
          backgroundColor: isActive ? `${config.color}20` : "transparent",
        }}
      >
        {seg.text}
      </span>
    );
  });
}

export default function WordingRiskPanel() {
  const setActivePanel = useStore((s) => s.setActivePanel);
  const wordingRisks = useStore((s) => s.wordingRisks);
  const articleText = useStore((s) => s.articleText);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const occurrenceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of wordingRisks) {
      counts[r.originalWord] = (counts[r.originalWord] || 0) + 1;
    }
    return counts;
  }, [wordingRisks]);

  const occurrenceRunningCounts = useMemo(() => {
    const running: Record<string, number> = {};
    return wordingRisks.map((r) => {
      running[r.originalWord] = (running[r.originalWord] || 0) + 1;
      return running[r.originalWord];
    });
  }, [wordingRisks]);

  const uniqueRiskWords = useMemo(() => {
    const seen = new Set<string>();
    return wordingRisks.filter((r) => {
      if (seen.has(r.originalWord)) return false;
      seen.add(r.originalWord);
      return true;
    });
  }, [wordingRisks]);

  const highlightedText = useMemo(
    () => buildHighlightedText(articleText, wordingRisks, expandedIndex),
    [articleText, wordingRisks, expandedIndex]
  );

  const highCount = wordingRisks.filter((w) => w.riskLevel === "high").length;
  const mediumCount = wordingRisks.filter((w) => w.riskLevel === "medium").length;

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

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
          <span className="text-[9px] text-[#3D4F66] font-mono">共 {wordingRisks.length} 处</span>
        </div>
        <p className="text-[11px] text-[#8B9AB5] leading-loose tracking-wide">
          {highlightedText}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2 pt-2 border-t border-[#1A2B45]">
          {uniqueRiskWords.map((w, i) => {
            const config = riskConfig[w.riskLevel];
            const count = occurrenceCounts[w.originalWord] || 0;
            return (
              <span key={i} className={`text-[9px] ${config.text} inline-flex items-center`}>
                <span className="inline-block w-1.5 h-1.5 rounded-full mr-1" style={{ backgroundColor: config.color }} />
                {w.originalWord}
                {count > 1 && <span className="ml-0.5 text-[#5A6B82]">×{count}</span>}
              </span>
            );
          })}
        </div>
      </div>

      {highCount + mediumCount > 0 && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#E85D4A]/8 border border-[#E85D4A]/20">
          <AlertTriangle size={14} className="text-[#E85D4A]" />
          <span className="text-[11px] text-[#E85D4A]">
            发现 {highCount} 处高风险 + {mediumCount} 处中风险，建议修改后再发布
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {wordingRisks.map((risk, i) => (
          <RiskCard
            key={i}
            risk={risk}
            index={occurrenceRunningCounts[i]}
            totalOccurrences={occurrenceCounts[risk.originalWord] || 1}
            isActive={expandedIndex === i}
            onToggle={() => handleToggle(i)}
          />
        ))}
      </div>
    </div>
  );
}
