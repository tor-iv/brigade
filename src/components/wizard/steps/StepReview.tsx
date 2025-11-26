'use client';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Download, ExternalLink, Globe } from 'lucide-react';

export function StepReview() {
  const { portfolio } = usePortfolioStore();

  const handleDownloadPDF = async () => {
    try {
      const response = await fetch('/api/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(portfolio),
      });
      
      if (!response.ok) throw new Error('Failed to generate PDF');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${portfolio.fullName.replace(/\s+/g, '_')}_Portfolio.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  const completionStatus = [
    { label: 'Basic Info', completed: !!portfolio.fullName && !!portfolio.email },
    { label: 'Experience', completed: portfolio.experience.length > 0 },
    { label: 'Skills', completed: portfolio.skills.length > 0 },
    { label: 'Gallery', completed: portfolio.dishes.length > 0 },
    { label: 'References', completed: portfolio.references.length > 0 },
  ];

  const allCompleted = completionStatus.every(s => s.completed);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Review & Export</h2>
        <p className="text-muted-foreground">
          You're almost done! Review your completion status and choose how you want to share your portfolio.
        </p>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Completion Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {completionStatus.map((status) => (
                <div key={status.label} className="flex items-center gap-2">
                  <CheckCircle2 
                    className={`h-5 w-5 ${status.completed ? 'text-green-500' : 'text-slate-200'}`} 
                  />
                  <span className={status.completed ? 'text-slate-900' : 'text-slate-400'}>
                    {status.label}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-slate-900 text-white border-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Web Portfolio
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-300 text-sm">
                A dynamic, interactive website showcasing your culinary journey with animations and rich visuals.
              </p>
              <Button className="w-full bg-white text-slate-900 hover:bg-slate-100" disabled={!allCompleted}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Publish & View Live
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                PDF Document
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">
                A clean, professional PDF optimized for printing and emailing to potential employers.
              </p>
              <Button variant="outline" className="w-full" onClick={handleDownloadPDF}>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
