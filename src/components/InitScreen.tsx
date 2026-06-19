import { useStore } from "@/store/useStore";
import { ScanSearch, Loader2, Shield } from "lucide-react";

export default function InitScreen() {
  const startAnalysis = useStore((s) => s.startAnalysis);
  const isAnalyzing = useStore((s) => s.isAnalyzing);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6">
      {isAnalyzing ? (
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <Loader2 size={32} className="text-[#E8A838] animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm text-[#C8D3E3] font-medium mb-1">正在分析页面内容</p>
            <p className="text-[10px] text-[#5A6B82]">识别公司名称、股票代码及争议用词…</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-[#E8A838]/10 flex items-center justify-center border border-[#E8A838]/20">
            <Shield size={28} className="text-[#E8A838]" />
          </div>
          <div className="text-center">
            <p className="text-base text-[#C8D3E3] font-semibold mb-2">舆情背景核查</p>
            <p className="text-[11px] text-[#5A6B82] leading-relaxed max-w-[240px]">
              自动识别页面中的公司名称、股票代码和高频争议词，提供同源追溯、公告对照和措辞风险提示
            </p>
          </div>
          <button
            onClick={startAnalysis}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E8A838] text-[#0A1628] text-sm font-medium hover:bg-[#F0B84A] active:scale-95 transition-all"
          >
            <ScanSearch size={16} />
            开始分析
          </button>
          <p className="text-[9px] text-[#3D4F66]">点击后将对当前页面内容进行智能识别</p>
        </div>
      )}
    </div>
  );
}
