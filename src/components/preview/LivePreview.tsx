'use client';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { getTemplate } from '@/components/templates/registry';

export function LivePreview() {
  const { portfolio, templateId } = usePortfolioStore();
  
  // Get the selected template component
  const Template = getTemplate(templateId || 'modern-grid').component;

  return <Template portfolio={portfolio} />;
}
