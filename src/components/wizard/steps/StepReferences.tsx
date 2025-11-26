'use client';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, Mail } from 'lucide-react';
import { Reference } from '@/lib/schema';
import { v4 as uuidv4 } from 'uuid';

export function StepReferences() {
  const { portfolio, updatePortfolio } = usePortfolioStore();

  const addReference = () => {
    const newRef: Reference = {
      id: uuidv4(),
      name: '',
      title: '',
      email: '',
      relationship: '',
      status: 'pending',
    };
    updatePortfolio({ references: [...portfolio.references, newRef] });
  };

  const removeReference = (id: string) => {
    updatePortfolio({
      references: portfolio.references.filter((r) => r.id !== id),
    });
  };

  const updateReference = (id: string, data: Partial<Reference>) => {
    updatePortfolio({
      references: portfolio.references.map((r) =>
        r.id === id ? { ...r, ...data } : r
      ),
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">References</h2>
          <Button onClick={addReference} size="sm" variant="outline">
            <Plus className="mr-2 h-4 w-4" /> Request Reference
          </Button>
        </div>

        {portfolio.references.length === 0 && (
          <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            Add mentors or chefs who can vouch for your skills.
          </div>
        )}

        {portfolio.references.map((ref) => (
          <Card key={ref.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {ref.name || 'New Reference'}
              </CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 uppercase font-bold tracking-wider">
                  {ref.status}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeReference(ref.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Referee Name</Label>
                  <Input
                    value={ref.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateReference(ref.id, { name: e.target.value })}
                    placeholder="Chef Name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Title / Workplace</Label>
                  <Input
                    value={ref.title}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateReference(ref.id, { title: e.target.value })}
                    placeholder="Executive Chef at ..."
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      className="pl-9"
                      type="email"
                      value={ref.email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateReference(ref.id, { email: e.target.value })}
                      placeholder="chef@restaurant.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Relationship</Label>
                  <Input
                    value={ref.relationship}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateReference(ref.id, { relationship: e.target.value })}
                    placeholder="e.g. Mentor, Head Chef"
                  />
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded text-xs text-muted-foreground">
                <p>
                  <strong>Note:</strong> An email will be sent to this address requesting a recommendation. 
                  Once they reply, it will appear in your portfolio automatically.
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
