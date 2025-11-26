'use client';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function StepBasicInfo() {
  const { portfolio, updatePortfolio } = usePortfolioStore();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            placeholder="e.g. Chef John Doe"
            value={portfolio.fullName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updatePortfolio({ fullName: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="title">Professional Title</Label>
          <Input
            id="title"
            placeholder="e.g. Pastry Chef"
            value={portfolio.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updatePortfolio({ title: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">About Me</Label>
        <Textarea
          id="bio"
          placeholder="Share your culinary journey, philosophy, and goals..."
          className="min-h-[150px]"
          value={portfolio.bio}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => updatePortfolio({ bio: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          Keep it professional but personal. 3-5 sentences recommended.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={portfolio.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updatePortfolio({ email: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number (Optional)</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={portfolio.phone || ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updatePortfolio({ phone: e.target.value })}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          placeholder="e.g. New York, NY"
          value={portfolio.location || ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => updatePortfolio({ location: e.target.value })}
        />
      </div>
    </div>
  );
}
