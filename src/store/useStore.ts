import { create } from "zustand";
import { useEffect } from "react";
import type { ActivePanel, IdentifiedCompany, DisputeWord, SentimentOverview, SourceTrace, AnnouncementMatch, WordingRisk } from "@/types";
import {
  sentimentOverviews,
  sourceTracesMap,
  announcementsMap,
  identifyCompaniesFromText,
  identifyDisputeWordsFromText,
  identifyWordingRisksFromText,
} from "@/data/mockData";
import { articleText } from "@/data/articleData";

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
  runAnalysis: () => void;
}

export const useStore = create<AppState>((set, get) => ({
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
    const overview = sentimentOverviews[company.stockCode] || null;
    const traces = sourceTracesMap[company.stockCode] || [];
    const announcements = announcementsMap[company.stockCode] || [];

    set({
      selectedCompany: company,
      sentimentOverview: overview,
      sourceTraces: traces,
      announcements: announcements,
    });
  },

  runAnalysis: () => {
    set({ isAnalyzing: true, activePanel: "main", articleText });

    setTimeout(() => {
      const identifiedCompanies = identifyCompaniesFromText(articleText);
      const disputeWords = identifyDisputeWordsFromText(articleText);
      const wordingRisks = identifyWordingRisksFromText(articleText);

      const firstCompany = identifiedCompanies[0] || null;
      const overview = firstCompany ? sentimentOverviews[firstCompany.stockCode] || null : null;
      const traces = firstCompany ? sourceTracesMap[firstCompany.stockCode] || [] : [];
      const announcements = firstCompany ? announcementsMap[firstCompany.stockCode] || [] : [];

      set({
        companies: identifiedCompanies,
        disputeWords,
        wordingRisks,
        selectedCompany: firstCompany,
        sentimentOverview: overview,
        sourceTraces: traces,
        announcements: announcements,
        isAnalyzing: false,
      });
    }, 800);
  },
}));

export function useAutoAnalysis() {
  const runAnalysis = useStore((s) => s.runAnalysis);
  const companies = useStore((s) => s.companies);

  useEffect(() => {
    if (companies.length === 0) {
      runAnalysis();
    }
  }, [companies.length, runAnalysis]);
}
