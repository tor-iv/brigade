import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import { Portfolio } from '@/lib/schema';

// Helper to generate HTML for the PDF
// In a real app, we might render the React component to a string, 
// but for now we'll construct a simple HTML wrapper that loads the same styles.
// Note: Tailwind classes need to be injected or we need to use a print stylesheet.
// For this prototype, we'll use a trick: we'll navigate to a special print page.

export async function POST(req: NextRequest) {
  try {
    const portfolio: Portfolio = await req.json();

    // Launch Puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    
    const page = await browser.newPage();

    // We need to render the content. 
    // Option A: Pass data to a page via URL (limited size)
    // Option B: Use local storage injection (tricky in headless)
    // Option C: Render HTML string here (hard to share styles)
    // Option D: Set content directly.
    
    // We'll use Option D with a simplified approach for the prototype:
    // We will construct a minimal HTML page that includes Tailwind via CDN for simplicity in the PDF generation context,
    // or we can try to render the actual React component if we set up the environment correctly.
    
    // For robustness in this environment, let's generate a clean HTML string based on the selected template.
    // This duplicates some logic but ensures the PDF looks good without complex networking.
    
    // ACTUALLY, the best way for Next.js is to have a dedicated /print route that takes a simplified payload or ID.
    // Since we don't have a database yet, we'll pass the data via a POST to an API that renders HTML.
    
    // Let's try to set the content directly.
    await page.setContent(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <script src="https://cdn.tailwindcss.com"></script>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
          <style>
            body { font-family: 'Inter', sans-serif; }
            h1, h2, h3, h4, .font-serif { font-family: 'Playfair Display', serif; }
            @page { margin: 0; size: A4; }
            .break-inside-avoid { break-inside: avoid; }
          </style>
        </head>
        <body>
          <div id="root">
            ${generateTemplateHtml(portfolio)}
          </div>
        </body>
      </html>
    `, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    });

    await browser.close();

    return new NextResponse(Buffer.from(pdfBuffer), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${portfolio.fullName.replace(/\s+/g, '_')}_Portfolio.pdf"`,
      },
    });

  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}

// Simple HTML generator that mimics our React templates
// This is a temporary solution until we have full SSR for the print page.
function generateTemplateHtml(portfolio: Portfolio) {
  const isMinimalist = portfolio.templateId === 'minimalist';
  
  if (isMinimalist) {
    return `
      <div class="p-16 bg-white min-h-screen text-slate-800">
        <header class="text-center mb-12">
          <h1 class="text-4xl font-normal tracking-wide uppercase mb-4 font-serif">${portfolio.fullName}</h1>
          <p class="text-sm font-sans tracking-[0.2em] text-slate-500 uppercase mb-4">${portfolio.title}</p>
          <div class="flex justify-center gap-6 text-xs font-sans text-slate-400 uppercase tracking-widest">
            <span>${portfolio.email}</span>
            <span>•</span>
            <span>${portfolio.location || ''}</span>
          </div>
        </header>

        <section class="mb-12 text-center max-w-xl mx-auto">
          <p class="text-xl leading-loose italic text-slate-600 font-serif">"${portfolio.bio}"</p>
        </section>

        ${portfolio.experience.length > 0 ? `
          <section class="mb-12">
            <div class="flex items-center justify-center mb-8">
              <span class="h-px w-12 bg-slate-200"></span>
              <h3 class="mx-4 text-xs font-sans font-bold uppercase tracking-widest text-slate-300">Experience</h3>
              <span class="h-px w-12 bg-slate-200"></span>
            </div>
            <div class="space-y-8 max-w-2xl mx-auto">
              ${portfolio.experience.map(exp => `
                <div class="text-center break-inside-avoid">
                  <h4 class="font-bold text-lg mb-1 font-serif">${exp.role}</h4>
                  <p class="text-slate-500 italic mb-2 font-serif">${exp.company} | ${exp.startDate} — ${exp.current ? 'Present' : exp.endDate}</p>
                  <p class="text-slate-600 leading-relaxed text-sm">${exp.description}</p>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
        
        ${portfolio.dishes.length > 0 ? `
          <section class="mb-12">
            <div class="flex items-center justify-center mb-8">
              <span class="h-px w-12 bg-slate-200"></span>
              <h3 class="mx-4 text-xs font-sans font-bold uppercase tracking-widest text-slate-300">Plates</h3>
              <span class="h-px w-12 bg-slate-200"></span>
            </div>
            <div class="grid grid-cols-1 gap-8 max-w-2xl mx-auto">
              ${portfolio.dishes.map(dish => `
                <div class="break-inside-avoid">
                  <div class="aspect-video bg-slate-50 mb-4 overflow-hidden">
                    <img src="${dish.imageUrl}" class="h-full w-full object-cover" />
                  </div>
                  <div class="text-center">
                    <p class="font-bold text-lg font-serif">${dish.title}</p>
                    <p class="text-xs font-sans text-slate-400 uppercase tracking-wider mt-1">${dish.tags.join(' / ')}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  }

  // Default: Modern Grid
  return `
    <div class="p-12 bg-white min-h-screen text-slate-900">
      <header class="border-b-2 border-slate-900 pb-8 mb-8">
        <h1 class="text-4xl font-serif font-bold tracking-tight uppercase">${portfolio.fullName}</h1>
        <div class="mt-4 flex items-center justify-between">
          <p class="text-lg font-medium text-slate-500 uppercase tracking-widest">${portfolio.title}</p>
          <div class="text-right text-xs text-slate-600">
            <p>${portfolio.email}</p>
            <p>${portfolio.phone || ''}</p>
            <p>${portfolio.location || ''}</p>
          </div>
        </div>
      </header>

      <section class="mb-8 break-inside-avoid">
        <h3 class="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">About Me</h3>
        <p class="text-base leading-relaxed text-slate-700 max-w-2xl">${portfolio.bio}</p>
      </section>

      ${portfolio.experience.length > 0 ? `
        <section class="mb-8">
          <h3 class="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Experience</h3>
          <div class="space-y-6">
            ${portfolio.experience.map(exp => `
              <div class="grid grid-cols-[1fr_3fr] gap-4 break-inside-avoid">
                <div class="text-sm text-slate-500 font-medium">
                  ${exp.startDate} — ${exp.current ? 'Present' : exp.endDate}
                </div>
                <div>
                  <h4 class="font-bold text-base font-serif">${exp.role}</h4>
                  <p class="text-slate-600 font-medium mb-1">${exp.company}</p>
                  <p class="text-slate-600 leading-relaxed text-sm">${exp.description}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${portfolio.dishes.length > 0 ? `
        <section class="mb-8">
          <h3 class="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Selected Works</h3>
          <div class="grid grid-cols-2 gap-4">
            ${portfolio.dishes.map(dish => `
              <div class="break-inside-avoid">
                <div class="aspect-[4/3] bg-slate-100 overflow-hidden mb-2">
                  <img src="${dish.imageUrl}" class="h-full w-full object-cover" />
                </div>
                <div>
                  <p class="font-bold text-sm font-serif">${dish.title}</p>
                  <p class="text-xs text-slate-500">${dish.tags.join(', ')}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}
    </div>
  `;
}
