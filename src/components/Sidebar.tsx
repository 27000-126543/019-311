import { useStore, useAutoAnalysis } from "@/store/useStore";
import MainPanel from "./MainPanel";
import SourceTracePanel from "./SourceTracePanel";
import AnnouncementPanel from "./AnnouncementPanel";
import WordingRiskPanel from "./WordingRiskPanel";
import InitScreen from "./InitScreen";
import { Shield, X } from "lucide-react";

export default function Sidebar() {
  useAutoAnalysis();

  const activePanel = useStore((s) => s.activePanel);
  const companies = useStore((s) => s.companies);
  const isAnalyzing = useStore((s) => s.isAnalyzing);
  const setActivePanel = useStore((s) => s.setActivePanel);

  const hasData = companies.length > 0 || isAnalyzing;

  return (
    <div className="w-[420px] h-screen bg-[#0A1628] flex flex-col border-l border-[#1A2B45]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1A2B45] flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#E8A838]/15 flex items-center justify-center">
            <Shield size={13} className="text-[#E8A838]" />
          </div>
          <span className="text-xs font-semibold text-[#C8D3E3] tracking-wide">舆情核查助手</span>
        </div>
        <div className="flex items-center gap-1">
          {hasData && activePanel !== "main" && (
            <button
              onClick={() => setActivePanel("main")}
              className="text-[10px] text-[#5A6B82] hover:text-[#8B9AB5] px-2 py-1 rounded hover:bg-[#1A2B45] transition-colors"
            >
              返回主页
            </button>
          )}
          <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-[#1A2B45] transition-colors">
            <X size={14} className="text-[#5A6B82]" />
          </button>
        </div>
      </div>

      {hasData && activePanel !== "main" && (
        <div className="flex items-center gap-0 px-3 py-1.5 border-b border-[#1A2B45] flex-shrink-0">
          {(["source", "announcement", "wording"] as const).map((panel) => {
            const labels = { source: "同源追溯", announcement: "公告对照", wording: "措辞提示" };
            return (
              <button
                key={panel}
                onClick={() => setActivePanel(panel)}
                className={`flex-1 text-center py-1.5 text-[10px] rounded-md transition-colors ${
                  activePanel === panel
                    ? "text-[#E8A838] bg-[#E8A838]/10 font-medium"
                    : "text-[#5A6B82] hover:text-[#8B9AB5]"
                }`}
              >
                {labels[panel]}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-3 custom-scrollbar">
        {!hasData ? (
          <InitScreen />
        ) : activePanel === "main" ? (
          <MainPanel />
        ) : activePanel === "source" ? (
          <SourceTracePanel />
        ) : activePanel === "announcement" ? (
          <AnnouncementPanel />
        ) : activePanel === "wording" ? (
          <WordingRiskPanel />
        ) : null}
      </div>

      <div className="px-4 py-2 border-t border-[#1A2B45] flex-shrink-0">
        <p className="text-[9px] text-[#3D4F66] text-center">
          数据仅供参考，请以官方公告为准 · 舆情核查助手 v1.0
        </p>
      </div>
    </div>
  );
}
