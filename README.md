# W!SE Assessment Analytics Dashboard

A React analytics dashboard for tracking and analyzing student performance on the [W!SE Financial Literacy Certification](https://www.wisefinancialstudents.com/) exam.

Built for teachers who want deeper insight into multi-cohort score trends, demographic equity gaps, and content-area weaknesses.

---

## Features

| Area | Details |
|---|---|
| **Dashboard** | Pass rate, average score, score distribution, radar chart by content category, year-over-year trend line |
| **Multi-Cohort Management** | Add/toggle cohorts, side-by-side comparison table & bar chart |
| **Student Roster** | Sortable, searchable table with IEP / ELL / FRL flags, per-student scores |
| **Demographics** | Pie + horizontal bar charts broken down by gender, ethnicity, grade level, and special populations |
| **CSV Import** | Upload a grade-book export; downloadable template included |
| **Settings** | Assessment constants, data summary |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+

### Install & Run

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

---

## CSV Import Format

Download the template from the **Import** dialog or use this header:

```
first_name,last_name,grade,gender,ethnicity,raw_score,iep,ell,frl,test_date,banking,budgeting,consumer,credit,insurance,investing,taxes
```

- `raw_score` = number of questions correct out of 60
- `iep` / `ell` / `frl` = `Yes` / `No` (or `true` / `false`)
- Category columns are optional (number correct per category)

---

## W!SE Exam Reference

| Metric | Value |
|---|---|
| Total questions | 60 |
| Passing threshold | 42 correct (70%) |
| Content categories | Banking, Budgeting, Consumer Skills, Credit & Debt, Insurance, Investing, Taxes |

---

## Tech Stack

- **React 18** + **React Router 6**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **Recharts** (charts)
- **PapaParse** (CSV parsing)
- **Lucide React** (icons)

---

## Project Structure

```
src/
├── components/
│   ├── layout/        # Sidebar, Header, Layout
│   ├── dashboard/     # Score overview, distribution, category radar, trend line
│   ├── cohorts/       # CohortCard, comparison chart, AddCohortModal
│   ├── demographics/  # Pie/bar breakdowns, special populations table
│   ├── students/      # StudentTable, ImportModal
│   └── common/        # StatCard, Badge, Modal, FilterBar, EmptyState
├── context/           # AppContext (global state via useReducer)
├── hooks/             # useCohorts, useStudents
├── pages/             # One file per route
├── utils/             # scoring.js, demographics.js, csvParser.js, formatters.js
└── data/              # constants.js, sampleData.js
```

---

*Not affiliated with W!SE Inc. Sample data is synthetically generated.*
