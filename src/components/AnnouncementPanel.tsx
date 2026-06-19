import { useStore } from "@/store/useStore";
import { ArrowLeft, FileText, MessageSquare, ScrollText, CheckCircle, XCircle } from "lucide-react";
import type { AnnouncementMatch } from "@/types";

const typeConfig: Record<string, { icon: typeof FileText; label: string; color: string; bg: string }> = {
  company_announcement: { icon: FileText, label: "公司公告", color: "text-[#3B82F6]", bg: "bg-[#3B82F6]/15" },
  regulatory_inquiry: { icon: ScrollText, label: "监管问询", color: "text-[#E8A838]", bg: "bg-[#E8A838]/15" },
  interactive_reply: { icon: MessageSquare, label: "互动回复", color: "text-[#8B5CF6]", bg: "bg-[#8B5CF6]/15" },
};

function AnnouncementCard({ announcement }: { announcement: AnnouncementMatch }) {
  const config = typeConfig[announcement.type];
  const Icon = config.icon;

  return (
    <div className="rounded-lg bg-[#0A1628]/60 border border-[#1A2B45] p-3 hover:bg-[#162440] transition-colors">
      <div className="flex items-start gap-2.5 mb-2">
        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${config.bg}`}>
          <Icon size={12} className={config.color} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-medium ${config.bg} ${config.color}`}>
              {config.label}
            </span>
            <span className="text-[9px] text-[#5A6B82] font-mono">{announcement.date}</span>
          </div>
          <p className="text-[11px] text-[#C8D3E3] leading-relaxed font-medium">{announcement.title}</p>
        </div>
      </div>

      <p className="text-[10px] text-[#8B9AB5] leading-relaxed mb-3 pl-9">{announcement.summary}</p>

      <div className="mb-3 pl-9">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[9px] text-[#5A6B82]">匹配度</span>
          <div className="flex-1 h-1.5 rounded-full bg-[#1A2B45] overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${announcement.matchScore}%`,
                backgroundColor:
                  announcement.matchScore >= 85
                    ? "#2ECC71"
                    : announcement.matchScore >= 70
                    ? "#E8A838"
                    : "#E85D4A",
              }}
            />
          </div>
          <span className="text-[10px] font-mono text-[#8B9AB5]">{announcement.matchScore}%</span>
        </div>
      </div>

      {announcement.matchedClaims.length > 0 && (
        <div className="pl-9 flex flex-col gap-2">
          {announcement.matchedClaims.map((claim, i) => (
            <div key={i} className="rounded-md bg-[#0F1E33] p-2 border border-[#1A2B45]">
              <div className="flex items-center gap-1 mb-1">
                {claim.consistent ? (
                  <CheckCircle size={10} className="text-[#2ECC71]" />
                ) : (
                  <XCircle size={10} className="text-[#E85D4A]" />
                )}
                <span className={`text-[9px] font-medium ${claim.consistent ? "text-[#2ECC71]" : "text-[#E85D4A]"}`}>
                  {claim.consistent ? "说法一致" : "说法不一致"}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-start gap-1.5">
                  <span className="text-[9px] text-[#5A6B82] flex-shrink-0 w-8">报道</span>
                  <span className="text-[10px] text-[#8B9AB5]">{claim.articleClaim}</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="text-[9px] text-[#5A6B82] flex-shrink-0 w-8">官方</span>
                  <span className="text-[10px] text-[#C8D3E3]">{claim.officialStatement}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AnnouncementPanel() {
  const setActivePanel = useStore((s) => s.setActivePanel);
  const announcements = useStore((s) => s.announcements);

  const inconsistentCount = announcements.reduce(
    (acc, a) => acc + a.matchedClaims.filter((c) => !c.consistent).length,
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
        <span className="text-sm font-medium text-[#C8D3E3]">公告对照</span>
      </div>

      {inconsistentCount > 0 && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#E8A838]/8 border border-[#E8A838]/20">
          <XCircle size={14} className="text-[#E8A838]" />
          <span className="text-[11px] text-[#E8A838]">
            检测到 {inconsistentCount} 处说法与官方表述不一致，请核实后再发布
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        {announcements.map((a) => (
          <AnnouncementCard key={a.id} announcement={a} />
        ))}
      </div>
    </div>
  );
}
