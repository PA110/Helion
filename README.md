# AI Resume Tailor

This is a starter scaffolding for an AI-powered resume and cover letter tailoring tool.

## Project Structure

- `src/app`: Next.js App Router (API routes and Pages)
- `src/components`: Reusable UI components
- `src/lib`: Utilities (AI orchestration, DB clients)
- `src/types`: TypeScript definitions
- `src/prompts`: AI prompt templates

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Set up environment variables (`.env.local`):
    ```
    OPENAI_API_KEY=your_key
    CLERK_SECRET_KEY=your_key
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```

## Design Document

Refer to `DESIGN.md` for the full system overview and architecture.
