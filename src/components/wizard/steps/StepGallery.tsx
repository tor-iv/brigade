'use client';

import React, { useRef, useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { mockService } from '@/lib/mock-service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, X, Loader2 } from 'lucide-react';
import { Dish } from '@/lib/schema';
import { v4 as uuidv4 } from 'uuid';

export function StepGallery() {
  const { portfolio, updatePortfolio } = usePortfolioStore();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsUploading(true);
      try {
        const file = e.target.files[0];
        const url = await mockService.uploadImage(file);
        
        const newDish: Dish = {
          id: uuidv4(),
          title: file.name.split('.')[0],
          imageUrl: url,
          tags: [],
        };

        updatePortfolio({
          dishes: [...portfolio.dishes, newDish],
        });
      } catch (error) {
        console.error('Upload failed', error);
      } finally {
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };

  const removeDish = (id: string) => {
    updatePortfolio({
      dishes: portfolio.dishes.filter((d) => d.id !== id),
    });
  };

  const updateDish = (id: string, data: Partial<Dish>) => {
    updatePortfolio({
      dishes: portfolio.dishes.map((d) =>
        d.id === id ? { ...d, ...data } : d
      ),
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Food Gallery</h2>
          <Button 
            onClick={() => fileInputRef.current?.click()} 
            disabled={isUploading}
          >
            {isUploading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Upload className="mr-2 h-4 w-4" />
            )}
            Upload Photo
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileSelect}
          />
        </div>

        {portfolio.dishes.length === 0 && (
          <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
            <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium">No photos yet</h3>
            <p className="text-sm">Upload high-quality photos of your best dishes.</p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.dishes.map((dish) => (
            <Card key={dish.id} className="overflow-hidden">
              <div className="relative aspect-video w-full bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.imageUrl}
                  alt={dish.title}
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => removeDish(dish.id)}
                  className="absolute top-2 right-2 rounded-full bg-black/50 p-1 text-white hover:bg-black/70 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="space-y-1">
                  <Label>Dish Name</Label>
                  <Input
                    value={dish.title}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateDish(dish.id, { title: e.target.value })}
                    className="h-8"
                  />
                </div>
                <div className="space-y-1">
                  <Label>Tags (comma separated)</Label>
                  <Input
                    value={dish.tags.join(', ')}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateDish(dish.id, { tags: e.target.value.split(',').map(t => t.trim()) })}
                    className="h-8 text-xs"
                    placeholder="e.g. French, Sous-vide, 2024"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
