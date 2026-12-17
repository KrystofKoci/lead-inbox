lead-inbox

A learning project for TypeScript, built step by step. It is a small lead-management script that will grow into a CRM with an AI reply assistant.

What it does today
Defines a typed Lead model (name, email, status, optional phone) with TypeScript.
Filters leads by status and counts them with a reusable function.
Lists all email addresses with map.
Checks the optional phone field before using it, so the program does not crash when a value is missing.
Planned next steps
Next.js and React interface for viewing and updating leads
PostgreSQL database (via Supabase) with SQL migrations and row-level security
AI-generated reply drafts that a human approves before anything is saved
Basic tests with Vitest and a Playwright end-to-end check
Stack

TypeScript, Node.js, tsx. Planned: Next.js, React, PostgreSQL, Supabase, Vercel.

Run it
npm install
npx tsx leads.ts

Status

Work in progress. The commit history shows each step.