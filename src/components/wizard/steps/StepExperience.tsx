'use client';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import { Experience } from '@/lib/schema';
import { v4 as uuidv4 } from 'uuid';

export function StepExperience() {
  const { portfolio, updatePortfolio } = usePortfolioStore();

  const addExperience = () => {
    const newExp: Experience = {
      id: uuidv4(),
      company: '',
      role: '',
      startDate: '',
      current: false,
      description: '',
    };
    updatePortfolio({ experience: [...portfolio.experience, newExp] });
  };

  const removeExperience = (id: string) => {
    updatePortfolio({
      experience: portfolio.experience.filter((e) => e.id !== id),
    });
  };

  const updateExperienceItem = (id: string, data: Partial<Experience>) => {
    updatePortfolio({
      experience: portfolio.experience.map((e) =>
        e.id === id ? { ...e, ...data } : e
      ),
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Work Experience Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Work Experience</h2>
          <Button onClick={addExperience} size="sm" variant="outline">
            <Plus className="mr-2 h-4 w-4" /> Add Role
          </Button>
        </div>

        {portfolio.experience.length === 0 && (
          <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            No experience added yet. Click &quot;Add Role&quot; to start.
          </div>
        )}

        {portfolio.experience.map((exp) => (
          <Card key={exp.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {exp.role || 'New Role'} at {exp.company || 'Company'}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeExperience(exp.id)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Company / Restaurant</Label>
                  <Input
                    value={exp.company}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateExperienceItem(exp.id, { company: e.target.value })
                    }
                    placeholder="Restaurant Name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Role / Position</Label>
                  <Input
                    value={exp.role}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateExperienceItem(exp.id, { role: e.target.value })
                    }
                    placeholder="e.g. Line Cook"
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={exp.startDate}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateExperienceItem(exp.id, { startDate: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={exp.endDate || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateExperienceItem(exp.id, { endDate: e.target.value })
                    }
                    disabled={exp.current}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={exp.description}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    updateExperienceItem(exp.id, { description: e.target.value })
                  }
                  placeholder="Describe your responsibilities and achievements..."
                  className="h-24"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
