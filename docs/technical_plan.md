# Brigade Portfolio Generator: Technical Implementation Plan

## 1. Executive Summary

This document outlines the technical architecture for the Brigade Portfolio Generator (Beta). The core challenge is delivering a high-fidelity web portfolio and a pixel-perfect printable PDF from the same data source, while maintaining a smooth user experience for students.

**Recommended Stack**: Next.js (App Router), TypeScript, Tailwind CSS, Supabase, and Puppeteer for PDF generation.

## 2. Technology Stack Recommendations

### Core Framework

- **Next.js 14+ (App Router)**:
  - **Why**: Best-in-class React framework. Server Components are ideal for the public portfolio pages (SEO, performance). API Routes handle the backend logic (email, PDF generation) without a separate server.
- **TypeScript**:
  - **Why**: Essential for maintainability and type safety, especially with the structured data of the portfolio (Tags, References, etc.).

### Frontend & Styling

- **Tailwind CSS**:
  - **Why**: Rapid styling, easy to create consistent design tokens (colors, typography) that match the Design Brief.
- **Shadcn/UI (Radix UI)**:
  - **Why**: Accessible, unstyled primitive components that we can easily theme to match the "Premium" aesthetic required. Great for the dashboard/editor UI.
- **Framer Motion**:
  - **Why**: For the "wow" factor animations (hover overlays, smooth transitions) requested in the brief.

### State & Forms (The Generator)

- **React Hook Form**:
  - **Why**: Performance and easy integration with validation libraries.
- **Zod**:
  - **Why**: Schema validation. We can share the validation schema between the frontend form and the backend API to ensure data integrity.
- **Zustand** or **React Context**:
  - **Why**: For managing the global state of the "Draft Portfolio" as the user moves through the wizard steps.

### PDF Generation (Critical)

- **Puppeteer (running on a serverless function or dedicated container)**:
  - **Why**: The requirement is a "stylized, printable version" that mirrors the design.
  - **Strategy**: We build a specific "Print Layout" page in Next.js (e.g., `/portfolio/[id]/print`), styled with CSS specifically for print (A4 dimensions). Puppeteer visits this hidden URL and "prints to PDF". This ensures the PDF looks exactly like the design without rebuilding the layout in a different language.

### Backend & Data

- **Supabase (PostgreSQL)**:
  - **Why**: "Backend-as-a-Service". Provides Auth, Database, and Storage out of the box.
  - **Auth**: Simple email/password or magic link for students.
  - **Storage**: Buckets for storing user uploaded images.
  - **Database**: Relational data is perfect for Students -> Portfolios -> Dishes/References.

### Image Handling

- **Sharp (via Next.js API)**:
  - **Why**: High-performance image processing.
  - **Metadata Scrubbing**: The requirements specify "automatic metadata scrubbing". We can strip EXIF data server-side before saving to storage.

### Email & Notifications

- **Resend**:
  - **Why**: Developer-friendly email API for sending the Reference Request emails. High deliverability and easy React-based email templates (react-email).

## 3. Architecture Overview

```mermaid
graph TD
    User[Student] -->|Interacts| WebApp[Next.js Web App]
    WebApp -->|Uploads Images| Storage[Supabase Storage]
    WebApp -->|Saves Data| DB[Supabase Database]

    subgraph "PDF Generation Flow"
        WebApp -->|Request PDF| API[Next.js API Route]
        API -->|Spins up| Puppeteer[Puppeteer Instance]
        Puppeteer -->|Visits| PrintView[Hidden Print Route]
        PrintView -->|Fetches Data| DB
        Puppeteer -->|Returns PDF| API
    end

    subgraph "Reference System"
        WebApp -->|Request Reference| EmailAPI[Resend API]
        EmailAPI -->|Sends Email| Referee[Referee]
        Referee -->|Submits Form| WebApp
        WebApp -->|Verifies & Saves| DB
    end
```

## 4. Key Workflows

### A. The "Wizard" (Student Experience)

1.  **Onboarding**: Auth & Basic Info.
2.  **Template Selection**: Updates a `theme` field in the state.
3.  **Content Entry**: Multi-step form (Bio, Experience, etc.). Auto-saves to local storage or DB draft.
4.  **Image Upload**: Client-side resize -> Upload to Supabase -> Server-side EXIF strip -> URL returned.
5.  **Preview**: Live preview using the actual Portfolio components.

### B. The Reference Loop

1.  Student enters Referee Email.
2.  System generates a unique `token` linked to the Student ID.
3.  System sends email with `brigade.com/reference/[token]`.
4.  Referee clicks link, sees a simple form "Recommending [Student Name]".
5.  Submission updates the `Reference` table with status `verified`.

### C. PDF Export

1.  User clicks "Download PDF".
2.  Server generates PDF from the `print` route.
3.  PDF is either streamed back directly or saved to Storage and a link is provided (better for performance).

## 5. Development Phases (Beta)

### Phase 1: Foundation

- Setup Next.js, Tailwind, Supabase.
- Implement Auth.
- Create Database Schema (Students, Portfolios, PortfolioItems, References).

### Phase 2: The Editor (Wizard)

- Build the multi-step form.
- Implement Image Upload with metadata scrubbing.
- Create the "Live Preview" shell.

### Phase 3: Templates & Rendering

- Build the 4-5 Design Templates as React Components.
- Ensure they are responsive (Web) and printable (PDF CSS).

### Phase 4: Reference System

- Implement Email sending.
- Build the Referee Submission page.
- Connect the verification loop.

### Phase 5: PDF Engine

- Setup Puppeteer generation route.
- Polish print styles for A4/Letter sizing.
