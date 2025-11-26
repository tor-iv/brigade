import React from 'react';
import { Portfolio } from '@/lib/schema';
import { ModernGrid } from './ModernGrid';
import { Minimalist } from './Minimalist';

import { CulinaryStory } from './CulinaryStory';

export type TemplateId = 'modern-grid' | 'minimalist' | 'culinary-story';

export const TEMPLATES: Record<TemplateId, { name: string; type: 'print' | 'web'; component: React.ComponentType<{ portfolio: Portfolio }> }> = {
  'modern-grid': {
    name: 'Modern Grid',
    type: 'print',
    component: ModernGrid,
  },
  'minimalist': {
    name: 'Minimalist',
    type: 'print',
    component: Minimalist,
  },
  'culinary-story': {
    name: 'Culinary Story (Web)',
    type: 'web',
    component: CulinaryStory,
  },
};

export function getTemplate(id: string) {
  return TEMPLATES[id as TemplateId] || TEMPLATES['modern-grid'];
}
