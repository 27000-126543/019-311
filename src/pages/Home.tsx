import Sidebar from "@/components/Sidebar";
import { articleText, articleTitle } from "@/data/articleData";

export default function Home() {
  const paragraphs = articleText.split("\n\n");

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
              <h1 className="text-lg font-semibold text-[#C8D3E3]">{articleTitle}</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-[10px] text-[#5A6B82]">21世纪经济报道</span>
                <span className="text-[10px] text-[#3D4F66]">·</span>
                <span className="text-[10px] text-[#5A6B82]">2026-06-18 10:15</span>
                <span className="text-[10px] text-[#3D4F66]">·</span>
                <span className="text-[10px] text-[#5A6B82]">记者 张明远</span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar">
            <article className="max-w-[680px] text-[#8B9AB5] text-sm leading-[1.9]">
              {paragraphs.map((para, idx) => {
                if (para.includes("声明")) {
                  return (
                    <p key={idx} className="mb-4 text-[#5A6B82] text-xs">
                      {para}
                    </p>
                  );
                }
                return <p key={idx} className="mb-4">{para}</p>;
              })}
            </article>
          </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
}
