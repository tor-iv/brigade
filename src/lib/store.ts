import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Portfolio, PortfolioSchema } from './schema';

interface PortfolioState {
  currentStep: number;
  portfolio: Portfolio;
  templateId: string;
  setStep: (step: number) => void;
  updatePortfolio: (data: Partial<Portfolio>) => void;
  setTemplateId: (id: string) => void;
  resetPortfolio: () => void;
}

const initialPortfolio: Portfolio = {
  fullName: '',
  title: '',
  bio: '',
  email: '',
  socials: [],
  experience: [],
  education: [],
  skills: [],
  services: [],
  dishes: [],
  references: [],
  templateId: 'classic',
  themeColor: 'slate',
};

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      currentStep: 0,
      portfolio: initialPortfolio,
      templateId: initialPortfolio.templateId, // Initialize templateId from initialPortfolio
      setStep: (step) => set({ currentStep: step }),
      updatePortfolio: (data) =>
        set((state) => ({
          portfolio: { ...state.portfolio, ...data },
        })),
      setTemplateId: (id) => set({ templateId: id }),
      resetPortfolio: () =>
        set({ currentStep: 0, portfolio: initialPortfolio, templateId: initialPortfolio.templateId }),
    }),
    {
      name: 'brigade-portfolio-draft',
    }
  )
);
