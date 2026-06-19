import { useStore } from "@/store/useStore";
import { ArrowLeft, Newspaper, Copy, Share2, Globe, CheckCircle, AlertTriangle } from "lucide-react";
import type { SourceTrace } from "@/types";

const channelIcons: Record<string, typeof Newspaper> = {
  newspaper: Newspaper,
  copy: Copy,
  share: Share2,
  globe: Globe,
};

function TraceNode({ trace, depth = 0 }: { trace: SourceTrace; depth?: number }) {
  const IconComp = channelIcons[trace.channelIcon] || Newspaper;

  return (
    <div className={depth > 0 ? "ml-6" : ""}>
      <div className="relative">
        {depth > 0 && (
          <div className="absolute -left-6 top-0 bottom-0 w-px bg-[#1A2B45]" />
        )}
        {depth > 0 && (
          <div className="absolute -left-6 top-4 w-4 h-px bg-[#1A2B45]" />
        )}
        <div
          className={`flex items-start gap-3 p-2.5 rounded-lg transition-colors ${
            trace.isOriginal
              ? "bg-[#E8A838]/8 border border-[#E8A838]/20"
              : "bg-[#0A1628]/60 border border-[#1A2B45] hover:bg-[#162440]"
          }`}
        >
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
              trace.isOriginal ? "bg-[#E8A838]/20" : "bg-[#1A2B45]"
            }`}
          >
            <IconComp size={12} className={trace.isOriginal ? "text-[#E8A838]" : "text-[#5A6B82]"} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[9px] text-[#5A6B82] font-mono">{trace.publishTime}</span>
              {trace.isOriginal ? (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] bg-[#E8A838]/15 text-[#E8A838]">
                  <CheckCircle size={8} />
                  最早来源
                </span>
              ) : trace.isRepost ? (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] bg-red-500/15 text-red-400">
                  <Copy size={8} />
                  搬运
                </span>
              ) : (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] bg-slate-500/15 text-slate-400">
                  二次加工
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#C8D3E3] leading-relaxed">{trace.title}</p>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-[9px] text-[#5A6B82]">{trace.channel}</span>
              <div className="flex items-center gap-1">
                <span className="text-[9px] text-[#5A6B82]">相似度</span>
                <div className="w-12 h-1 rounded-full bg-[#1A2B45] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${trace.similarity}%`,
                      backgroundColor:
                        trace.similarity >= 80
                          ? "#E85D4A"
                          : trace.similarity >= 60
                          ? "#E8A838"
                          : "#2ECC71",
                    }}
                  />
                </div>
                <span className="text-[9px] font-mono text-[#8B9AB5]">{trace.similarity}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {trace.children.length > 0 && (
        <div className="mt-1.5 flex flex-col gap-1.5">
          {trace.children.map((child) => (
            <TraceNode key={child.id} trace={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SourceTracePanel() {
  const setActivePanel = useStore((s) => s.setActivePanel);
  const sourceTraces = useStore((s) => s.sourceTraces);

  const totalReposts = sourceTraces.reduce(
    (acc, t) => acc + t.children.filter((c) => c.isRepost).length,
    0
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <button
          onClick={() => setActivePanel("main")}
          className="w-6 h-6 rounded flex items-center justify-center hover:bg-[#1A2B45] transition-colors"
        >
          <ArrowLeft size={14} className="text-[#8B9AB5]" />
        </button>
        <span className="text-sm font-medium text-[#C8D3E3]">同源追溯</span>
      </div>

      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#E85D4A]/8 border border-[#E85D4A]/20">
        <AlertTriangle size={14} className="text-[#E85D4A]" />
        <span className="text-[11px] text-[#E85D4A]">
          检测到 {totalReposts} 条搬运内容，请核实原始来源后再引用
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {sourceTraces.map((trace) => (
          <TraceNode key={trace.id} trace={trace} />
        ))}
      </div>
    </div>
  );
}
