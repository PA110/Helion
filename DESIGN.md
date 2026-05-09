# AI-Powered Resume & Cover Letter Tailoring Tool - Design Document

## 1. System Overview and User Workflow

The tool is designed to automate the tedious process of tailoring job applications while maintaining high quality and human-like touch.

### User Workflow:
1.  **Onboarding & Profile Creation**: User signs up and uploads their master résumé (PDF/Docx).
2.  **Parsing**: The system parses the résumé into a structured JSON format.
3.  **Job Input**: User provides a job description (URL or text).
4.  **Tailoring (AI)**:
    *   System analyzes the JD for keywords and required skills.
    *   System re-writes résumé bullet points to highlight relevant experience using quantified impact statements (X-Y-Z formula).
    *   System generates a custom cover letter addressing the specific job requirements and company culture.
5.  **Review & Consent**: User reviews the tailored documents. User provides additional data required for application forms (e.g., citizenship, desired salary).
6.  **Apply (Optional/Automated)**: With user consent, the system assists in filling out the application or provides a streamlined package for the user to submit.
7.  **Iteration**: User can update their master profile, which will be reflected in future applications.

## 2. Tech Stack Recommendation

*   **Frontend**: **Next.js (React)** with **Tailwind CSS**.
    *   *Rationale*: Fast development, SSR for SEO (if landing pages are needed), and excellent developer experience.
*   **Backend**: **Next.js API Routes** (Serverless) or **Node.js/Fastify**.
    *   *Rationale*: Seamless integration with the frontend and easy scaling.
*   **AI Services**: **OpenAI GPT-4o** (for high-quality reasoning) and **Claude 3.5 Sonnet** (for natural, human-like writing). **LangChain** for orchestration.
*   **Database**: **PostgreSQL** (via Supabase or Prisma) for structured data (User profiles, applications). **Redis** for caching and session management.
*   **Authentication**: **Clerk** or **NextAuth.js**.
    *   *Rationale*: Secure, managed authentication with support for social logins and MFA.
*   **File Storage**: **AWS S3** or **Supabase Storage**.
    *   *Rationale*: Industry standard for secure file storage.
*   **Deployment**: **Vercel**.
    *   *Rationale*: Optimized for Next.js, built-in CI/CD.

## 3. Architecture Diagram & API Sketch

### Architecture (ASCII):
```
[User Browser] <--> [Vercel / Next.js Frontend]
                        |
                        v
                [Next.js API Routes] <--> [Clerk Auth]
                /        |        \
[Supabase/Postgres]  [S3 Storage]  [OpenAI/Claude API]
       (DB)           (Files)           (AI)
```

### API Sketch:

*   `POST /api/resume/upload`: Uploads and parses the master résumé.
    *   *Payload*: `multipart/form-data` (file).
    *   *Success*: `201 Created` with JSON representation of the résumé.
*   `POST /api/tailor`: Generates tailored résumé and cover letter.
    *   *Payload*: `{ resume_id: string, job_description: string, options: { ... } }`
    *   *Success*: `200 OK` with `{ tailored_resume: string, cover_letter: string }`.
*   `POST /api/apply`: Records user consent and starts application flow.
    *   *Payload*: `{ application_id: string, consent: boolean, qa_data: { ... } }`
*   `GET /api/profile`: Retrieves user profile and application history.

## 4. MVP Feature Set & Roadmap

### MVP (Must-Have):
*   PDF/Docx upload and parsing.
*   Resume tailoring (bullet point optimization).
*   Cover letter generation.
*   Secure user accounts.
*   Export tailored documents as PDF.

### Phase 2:
*   Browser extension for one-click job description fetching.
*   Multi-language support.
*   Advanced template selection for PDFs.

### Phase 3:
*   Auto-fill application forms (Consent-based).
*   Analytics dashboard (Applications sent, interview rate).
*   AI-powered interview prep based on the tailored resume.

## 5. Security, Privacy, and Compliance

*   **Data Ownership**: Users own their data. Easy "Delete Account" option that wipes all PII.
*   **Encryption**: Data encrypted at rest (AES-256) and in transit (TLS 1.3).
*   **Consent**: Granular consent for AI processing and third-party applications.
*   **Audit Logs**: Log all access to sensitive user data.
*   **PII Masking**: Option to mask PII before sending data to AI providers.

## 6. Example Data Contracts and Prompts

### Data Contract (Resume JSON):
```json
{
  "personal_info": { "name": "", "email": "", "phone": "" },
  "experience": [
    {
      "company": "",
      "role": "",
      "bullets": ["Managed a team of 5", "Reduced costs by 20%"]
    }
  ],
  "skills": ["React", "Node.js", "LLMs"]
}
```

### AI Prompt (Resume Tailoring):
> "You are an expert career coach. Tailor the following resume bullet points for a [Job Title] role at [Company]. Use the X-Y-Z formula (Accomplished [X] as measured by [Y], by doing [Z]). Ensure the tone is professional yet natural, avoiding typical AI buzzwords. Focus on high-impact keywords found in this JD: [Job Description]."

## 7. MVP Implementation Plan

1.  **Week 1**: Setup project structure, Auth, and DB schema.
2.  **Week 2**: Implement Résumé parsing and AI tailoring logic.
3.  **Week 3**: Build UI for upload, review, and export.
4.  **Week 4**: Testing, security hardening, and deployment.

## 8. Non-Functional Requirements

*   **Accessibility**: WCAG 2.1 AA compliance.
*   **Performance**: LCP < 2.5s, API responses < 5s (using streaming for AI).
*   **Scalability**: Stateless API design for horizontal scaling.
*   **Internationalization**: i18next support for multiple locales.
