# 📘 IEESP — India Enterprise & Export Support Platform (MVP)

IEESP is a decision-first guidance platform designed to help first-time Indian business owners understand how to legally start a business, what is mandatory, and what to do next — in minutes.

This repository contains the MVP implementation with a fully working guided flow and decision engine.

## 🎯 Problem Statement

Starting a business in India is confusing because:
- Information is scattered across multiple portals
- Compliance steps are unclear
- Government schemes are hard to find and understand
- Language and legal complexity overwhelm first-time founders
- Entrepreneurs waste days figuring out what should take minutes.

## ✅ What This MVP Does

The MVP focuses on clarity, not completeness.

A user can:
- Answer a few guided questions
- Get a system-decided business structure
- See mandatory vs optional registrations
- View a document checklist
- Discover relevant government schemes
- Reach a clear final summary without confusion

## 🚫 What This MVP Intentionally Does NOT Do

To protect focus and delivery, the following are out of scope for MVP:
- User login / authentication
- Application filing on government portals
- Real-time government API integrations
- AI / chatbot assistance
- Export workflows (Phase 2)
- Content blogs or scheme libraries

IEESP is a decision engine, not an information dump.

## 🧭 Core User Flow
```
Landing
→ Intent (New / Formalize)
→ Business Nature
→ Location (State)
→ Ownership
→ Scale
→ Decision Result
→ Documents
→ Schemes
→ Final Summary

```

Each screen answers one question only.

## 🧠 Decision Logic (High Level)

The system recommends the simplest legal structure based on:
- Ownership type
- Business nature
- Expected scale

Registrations are categorized as:
- **Required Now**
- **Required Later (Conditional)**

Scheme suggestions are:
- Limited to 2–4 relevant schemes
- Linked to official government sources

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- React Router v6

### State Management
- React Context (FlowContext)
- No Redux / Zustand (by design)

### Logic
- Pure TypeScript decision engine
- No backend dependency for MVP

### Deployment (planned)
- Vercel / Netlify

## 📂 Project Structure

```
src/
├─ app/ # App & routing
├─ screens/ # One screen per step
├─ logic/ # Decision engine (pure TS)
├─ store/ # FlowContext (global state)
├─ data/ # states.json, schemes.json, registrations.json
├─ components/ # Reusable UI components
└─ utils/ # Helpers (PDF export planned)

```

<!-- ## ▶️ Running the Project Locally

```bash

npm install
npm run dev
```

## Then open : http://localhost:5173 🚀 -->

## 🧪 Current MVP Status

✅ End-to-end guided flow working  
✅ Decision engine wired  
✅ Context-based state management  

❌ No persistence on refresh (planned hardening)  
❌ No PDF export yet

## 🔐 Design Principles

- Decision clarity > feature richness
- Fewer choices = more confidence
- Conservative recommendations
- Finish > perfect

## 📌 Next Planned Milestones

- Flow hardening (route guards, refresh handling)
- PDF summary export
- Minimal UI polish
- Phase-2 planning (exports, integrations)

## 👤 Maintainer

Built and maintained by a Rutvik Patil, following a strict product-first execution approach.

## 📄 License

MIT License
