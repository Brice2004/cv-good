# CvGood Website Implementation Plan

## 1. Project Overview
**CvGood** is a modern CV builder platform with a premium aesthetic. It offers three subscription levels (Free, Basic, Premium) with varying features like number of CVs, template access, and AI assistance.

## 2. Tech Stack
- **Framework**: Next.js 14+ (App Router, TypeScript)
- **Styling**: Tailwind CSS, Framer Motion (for animations)
- **Icons**: Lucide React
- **PDF Generation**: `react-pdf`
- **Database**: Supabase/PostgreSQL (Prisma ORM)
- **Auth**: NextAuth.js (JWT & Google OAuth)
- **Payment**: Stripe

## 3. Core Features
- [ ] **Landing Page**: Premium hero section, pricing table, and feature list.
- [ ] **Authentication**: Login/Signup with email and Google.
- [ ] **User Dashboard**: Overview of saved CVs and subscription status.
- [ ] **CV Editor**:
    - Multi-step form (Personal Info, Education, Experience, Skills).
    - Drag-and-drop section reordering.
    - Real-time preview.
- [ ] **Templates**:
    - 2 Free models.
    - 3 Basic models.
    - All Premium models.
- [ ] **PDF Export**: Single-click PDF generation without watermark for paid users.
- [ ] **Subscription**: Stripe checkout integration (Basic/Premium).
- [ ] **AI Assistant** (Premium): Content suggestions using OpenAI API.

## 4. Folder Structure
```text
src/
├── app/                  # Next.js App Router
│   ├── (auth)/           # Login, Register
│   ├── (dashboard)/      # User Dashboard
│   ├── editor/           # CV Builder Interface
│   └── api/              # API routes
├── components/           # UI Components
│   ├── ui/               # Base UI (Button, Input, etc.)
│   ├── editor/           # Editor specific components
│   └── templates/        # CV Templates
├── lib/                  # Utilities (Prisma, Stripe, etc.)
├── store/                # State management (Zustand)
└── types/                # Typescript definitions
```
