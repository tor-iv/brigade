'use client';

import React from 'react';
import { WizardLayout } from '@/components/wizard/WizardLayout';
import { LivePreview } from '@/components/preview/LivePreview';
import { usePortfolioStore } from '@/lib/store';

import { StepBasicInfo } from '@/components/wizard/steps/StepBasicInfo';
import { StepExperience } from '@/components/wizard/steps/StepExperience';
import { StepSkills } from '@/components/wizard/steps/StepSkills';
import { StepGallery } from '@/components/wizard/steps/StepGallery';
import { StepReferences } from '@/components/wizard/steps/StepReferences';

import { StepReview } from '@/components/wizard/steps/StepReview';

export default function EditorPage() {
  const { currentStep } = usePortfolioStore();

  // Simple step router
  const renderStep = () => {
    switch (currentStep) {
      case 0: return <StepBasicInfo />;
      case 1: return <StepExperience />;
      case 2: return <StepSkills />;
      case 3: return <StepGallery />;
      case 4: return <StepReferences />;
      case 5: return <StepReview />;
      default: return <div>Unknown Step</div>;
    }
  };

  return (
    <WizardLayout preview={<LivePreview />}>
      {renderStep()}
    </WizardLayout>
  );
}
