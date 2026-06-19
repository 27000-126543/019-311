import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <div className="flex-1 bg-[#060E1A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="flex flex-col h-full relative z-10">
          <div className="flex items-center gap-3 px-8 py-5 border-b border-[#1A2B45]">
            <div className="w-8 h-8 rounded-lg bg-[#E8A838]/15 flex items-center justify-center">
              <span className="text-[#E8A838] text-sm font-bold">财</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-[#C8D3E3]">星河智联子公司被曝财务异常，深交所紧急问询</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-[10px] text-[#5A6B82]">21世纪经济报道</span>
                <span className="text-[10px] text-[#3D4F66]">·</span>
                <span className="text-[10px] text-[#5A6B82]">2026-06-17 10:15</span>
                <span className="text-[10px] text-[#3D4F66]">·</span>
                <span className="text-[10px] text-[#5A6B82]">记者 张明远</span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar">
            <article className="max-w-[680px] text-[#8B9AB5] text-sm leading-[1.9]">
              <p className="mb-4">
                <span className="text-[#C8D3E3] font-medium">星河智联（002481）</span>子公司星河数据科技有限公司近日被曝财务异常，多笔款项流向不明。据称，该公司或将面临监管调查。有市场传闻称，星河智联疑似存在关联交易问题，公司暴雷风险加大。可能影响其在AI领域的布局。
              </p>
              <p className="mb-4">
                记者从多个渠道获悉，星河数据科技在2026年第一季度有多笔大额资金转出，合计金额超过2.3亿元。这些资金的接收方包括三家注册时间不足半年的新公司，且注册地均位于同一栋写字楼。
              </p>
              <p className="mb-4">
                对此，深交所已于6月17日上午向星河智联下发问询函（公司部问询〔2026〕第128号），要求公司就子公司财务情况、关联交易、资金流向等问题进行说明，并在5个交易日内回复。
              </p>
              <p className="mb-4">
                星河智联在当日晚间发布说明公告，确认所有款项用途合规，不存在资金挪用情况。公司已聘请独立审计机构进行专项审计，预计将在30个工作日内完成。
              </p>
              <p className="mb-4">
                值得注意的是，近期另有市场传闻称星河智联或将收购海外AI实验室。公司在投资者互动平台回应称，目前没有应披露而未披露的重大事项，请投资者以公司公告为准。
              </p>
              <p className="mb-4 text-[#5A6B82]">
                （声明：本文仅为模拟新闻稿，用于演示舆情核查工具功能，所有公司名称及事件均为虚构。）
              </p>
            </article>
          </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
}
