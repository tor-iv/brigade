import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChefHat } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-slate-900">
      <div className="max-w-2xl text-center space-y-8 p-8">
        <div className="flex justify-center mb-4">
          <div className="bg-slate-900 p-4 rounded-full">
            <ChefHat className="h-12 w-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-5xl font-serif font-bold tracking-tight text-slate-900">
          Brigade Portfolio
        </h1>
        
        <p className="text-xl text-slate-600 leading-relaxed">
          The professional standard for culinary portfolios. Create a stunning, verified record of your career, dishes, and skills in minutes.
        </p>

        <div className="flex justify-center gap-4 pt-4">
          <Link href="/editor">
            <Button size="lg" className="h-12 px-8 text-lg gap-2">
              Create Your Portfolio <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <p className="text-sm text-slate-400 pt-12">
          &copy; 2024 Brigade. Built for culinary professionals.
        </p>
      </div>
    </div>
  );
}
