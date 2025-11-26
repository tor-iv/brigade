'use client';

import React, { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Plus } from 'lucide-react';

const SUGGESTED_SKILLS = [
  'Knife Skills', 'Sous Vide', 'Pastry', 'Baking', 'Plating',
  'Food Safety', 'Inventory Management', 'Menu Design', 'Butchery',
  'Sauce Making', 'Fermentation', 'Team Leadership'
];

export function StepSkills() {
  const { portfolio, updatePortfolio } = usePortfolioStore();
  const [inputValue, setInputValue] = useState('');

  const addSkill = (skill: string) => {
    if (!skill.trim()) return;
    if (portfolio.skills.includes(skill)) return;
    
    updatePortfolio({
      skills: [...portfolio.skills, skill.trim()]
    });
    setInputValue('');
  };

  const removeSkill = (skillToRemove: string) => {
    updatePortfolio({
      skills: portfolio.skills.filter(s => s !== skillToRemove)
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill(inputValue);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Skills & Specialties</Label>
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a skill and press Enter..."
            />
            <Button onClick={() => addSkill(inputValue)} size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Add technical skills, cuisines, or soft skills.
          </p>
        </div>

        {/* Selected Skills */}
        <div className="flex flex-wrap gap-2 min-h-[40px] p-4 rounded-lg border bg-slate-50">
          {portfolio.skills.length === 0 && (
            <span className="text-sm text-muted-foreground italic">No skills added yet.</span>
          )}
          {portfolio.skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="ml-2 hover:text-destructive focus:outline-none"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>

        {/* Suggestions */}
        <div className="space-y-2">
          <Label className="text-xs uppercase text-muted-foreground">Suggestions</Label>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_SKILLS.map((skill) => (
              <button
                key={skill}
                onClick={() => addSkill(skill)}
                disabled={portfolio.skills.includes(skill)}
                className="text-xs border rounded-full px-3 py-1 hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                + {skill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
