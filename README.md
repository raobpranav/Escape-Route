# Escape Route 🌱

### AI-Powered Recovery & Emotional Wellness Platform

## 📌 Overview

Escape Route is an AI-assisted emotional recovery platform designed to support individuals recovering from addiction, emotional distress, loneliness, anxiety, and relapse triggers.

The platform combines:

* AI-powered journal analysis
* Emotional wellness tracking
* Recovery progress visualization
* Grounding exercises
* SOS emergency contact support
* Medication reminders
* AI conversational assistance

into one calming and recovery-focused ecosystem.

---

# 🚀 Features

## 🧠 AI Journal Analysis

Users can write daily journal entries describing:

* emotions
* cravings
* stress
* loneliness
* thoughts

The AI analyzes entries using a **local Mistral LLM via Ollama** to detect:

* emotional decline
* relapse indicators
* anxiety patterns
* loneliness
* wellness scores

---

## 📈 Recovery Dashboard

Interactive dashboard displaying:

* Wellness Score
* Emotional Status
* Recovery Progress Graph
* Journaling Streak
* Recent Journal Entries

---

## 🌱 Grounding Exercises

Interactive breathing exercises with:

* guided breathing phases
* timer controls
* stop functionality
* calming visual animations

Designed to reduce stress and anxiety during vulnerable moments.

---

## 💊 Medication Reminder System

Users can:

* add medications
* set dosage
* set prescription notes
* configure reminder timings
* delete reminders

The system triggers alerts at the exact scheduled time.

---

## 🆘 SOS Contact System

Users can securely store trusted emergency contacts for future support integration.

---

## 🤖 AI Recovery Chat

A conversational AI assistant powered by:

* Ollama
* Mistral LLM

Provides:

* emotional support
* coping suggestions
* structured responses
* conversational guidance

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Tailwind CSS
* Recharts
* React Router DOM

## Backend & Database

* Supabase Authentication
* Supabase PostgreSQL Database

## AI Integration

* Ollama
* Mistral LLM

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone <your-repository-url>
cd escape-route
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

---

## 3️⃣ Install Ollama

Download:

* [https://ollama.com](https://ollama.com)

---

## 4️⃣ Pull Mistral Model

```bash
ollama pull mistral
```

---

## 5️⃣ Start Ollama

```bash
ollama serve
```

---

## 6️⃣ Setup Supabase

Create these tables:

### profiles

```sql
create table profiles (
  id uuid primary key,
  name text,
  age int,
  sex text
);
```

---

### journals

```sql
create table journals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  title text,
  mood text,
  content text,
  ai_analysis jsonb,
  risk_score int,
  created_at timestamp default now()
);
```

---

### sos_contacts

```sql
create table sos_contacts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  contact_name text,
  phone text
);
```

---

### medications

```sql
create table medications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  medicine_name text,
  dosage text,
  notes text,
  medicine_time text,
  created_at timestamp default now()
);
```

---

# 🔒 Enable Row Level Security

Enable RLS for all tables.

Example:

```sql
alter table medications enable row level security;
```

---

# ▶️ Run Project

```bash
npm run dev
```

---

# 🧠 AI Model Configuration

The project uses:

* Ollama
* Mistral local model

Benefits:

* privacy-focused
* offline AI support
* no API costs
* fast local inference

---

# 🎨 Design Philosophy

The UI is intentionally designed with:

* soft colors
* calming visuals
* minimal stress-inducing elements
* emotionally safe layouts

to create a supportive environment for recovery.

---

# 🔮 Future Improvements

Planned features:

* Push notifications
* WhatsApp SOS alerts
* Voice emotion analysis
* Relapse prediction AI
* Community recovery spaces
* Mobile app support

---

# 👨‍💻 Team

### Team Name:

## Escape Route

Built for:

### AI for DrugFree Hackathon

---

# ❤️ Mission

Escape Route aims to provide:

> proactive emotional intervention before relapse occurs.

Instead of reacting after a crisis, the platform helps users recognize emotional decline early and stay connected to recovery support systems.
