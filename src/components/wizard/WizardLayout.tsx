'use client';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TEMPLATES } from "@/components/templates/registry";

import { StepReview } from './steps/StepReview';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface WizardLayoutProps {
  children: React.ReactNode;
  preview: React.ReactNode;
}

export function WizardLayout({ children, preview }: WizardLayoutProps) {
  const { currentStep, setStep, templateId, setTemplateId } = usePortfolioStore();
  const [previewMode, setPreviewMode] = React.useState<'web' | 'print'>('print');

  // Auto-switch preview mode based on template type
  React.useEffect(() => {
    const template = TEMPLATES[templateId as keyof typeof TEMPLATES];
    if (template) {
      setPreviewMode(template.type);
    }
  }, [templateId]);

  const steps = [
    { title: 'Basic Info', description: 'Who are you?' },
    { title: 'Experience', description: 'Where have you worked?' },
    { title: 'Skills', description: 'What can you do?' },
    { title: 'Gallery', description: 'Show your dishes' },
    { title: 'References', description: 'Who vouches for you?' },
    { title: 'Review', description: 'Export your portfolio' },
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {/* Left Panel: Editor */}
      <div className="flex w-full flex-col border-r bg-white md:w-[600px] lg:w-[700px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-8 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-serif font-bold">
              B
            </div>
            <span className="font-semibold">Brigade</span>
          </div>
          
          <div className="flex items-center gap-4">
             <Select value={templateId} onValueChange={setTemplateId}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Template" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(TEMPLATES).map(([id, template]) => (
                  <SelectItem key={id} value={id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              Save Draft
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-slate-100">
          <div 
            className="h-full bg-slate-900 transition-all duration-500 ease-in-out" 
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step Navigation */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-900">
                {currentStep + 1}
              </span>
              <span>Step {currentStep + 1} of {steps.length}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {steps[currentStep].title}
            </h1>
            <p className="text-slate-500">
              {steps[currentStep].description}
            </p>
          </div>

          {children}
        </div>

        {/* Footer Actions */}
        <div className="border-t bg-slate-50 p-4">
          <div className="flex justify-between">
            <Button
              variant="ghost"
              onClick={() => setStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            <Button
              onClick={() => setStep(Math.min(steps.length - 1, currentStep + 1))}
              disabled={currentStep === steps.length - 1}
            >
              {currentStep === steps.length - 1 ? 'Finish' : 'Next Step'}
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel: Preview */}
      <div className="hidden flex-1 bg-slate-100 p-8 md:flex md:flex-col md:items-center md:justify-center overflow-hidden">
        <div className="mb-4">
           <Tabs value={previewMode} onValueChange={(v) => setPreviewMode(v as 'web' | 'print')}>
            <TabsList>
              <TabsTrigger value="print">Print Preview</TabsTrigger>
              <TabsTrigger value="web">Web Preview</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        <div className={`h-full w-full overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-slate-900/5 transition-all duration-500 ${previewMode === 'print' ? 'max-w-[800px] aspect-[1/1.414]' : 'max-w-full'}`}>
          <div className="h-full overflow-y-auto scrollbar-hide">
            {preview}
          </div>
        </div>
      </div>
    </div>
  );
}
