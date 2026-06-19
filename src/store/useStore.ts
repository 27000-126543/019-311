import { create } from "zustand";
import type { ActivePanel, IdentifiedCompany, DisputeWord, SentimentOverview, SourceTrace, AnnouncementMatch, WordingRisk } from "@/types";
import { mockCompanies, mockDisputeWords, mockSentimentOverview, mockSourceTraces, mockAnnouncements, mockWordingRisks, mockArticleText } from "@/data/mockData";

interface AppState {
  activePanel: ActivePanel;
  companies: IdentifiedCompany[];
  disputeWords: DisputeWord[];
  selectedCompany: IdentifiedCompany | null;
  sentimentOverview: SentimentOverview | null;
  sourceTraces: SourceTrace[];
  announcements: AnnouncementMatch[];
  wordingRisks: WordingRisk[];
  articleText: string;
  isAnalyzing: boolean;

  setActivePanel: (panel: ActivePanel) => void;
  selectCompany: (company: IdentifiedCompany) => void;
  startAnalysis: () => void;
}

export const useStore = create<AppState>((set) => ({
  activePanel: "main",
  companies: [],
  disputeWords: [],
  selectedCompany: null,
  sentimentOverview: null,
  sourceTraces: [],
  announcements: [],
  wordingRisks: [],
  articleText: "",
  isAnalyzing: false,

  setActivePanel: (panel) => set({ activePanel: panel }),

  selectCompany: (company) => {
    const overview = mockSentimentOverview[company.stockCode] || null;
    set({
      selectedCompany: company,
      sentimentOverview: overview,
    });
  },

  startAnalysis: () => {
    set({ isAnalyzing: true, activePanel: "main" });

    setTimeout(() => {
      set({
        companies: mockCompanies,
        disputeWords: mockDisputeWords,
        selectedCompany: mockCompanies[0],
        sentimentOverview: mockSentimentOverview["002481"],
        sourceTraces: mockSourceTraces,
        announcements: mockAnnouncements,
        wordingRisks: mockWordingRisks,
        articleText: mockArticleText,
        isAnalyzing: false,
      });
    }, 1200);
  },
}));
