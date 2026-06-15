import type { ResearchResponse } from "../types/research";

export const researchMock: ResearchResponse = {
  company: "Larsen & Toubro",
  ticker: "LT.NS",

  summary: `
Larsen & Toubro is one of India's largest engineering and infrastructure companies.

The company has built a strong reputation over decades through execution excellence, scale, and diversification.
`,

  story: `
In the late 1930s, two Danish engineers arrived in India.

Henning Holck-Larsen and Søren Kristian Toubro noticed a gap in India's engineering capabilities and decided to build a company that could serve the country's industrial ambitions.

What began as a small partnership eventually evolved into one of India's most important industrial enterprises.
`,

  moat: `
- Strong brand built over decades
- Large-scale project execution capabilities
- Deep government relationships
- Engineering expertise difficult to replicate
- Diversified business segments
`,

  risks: `
- Infrastructure spending cycles
- Project execution delays
- Rising competition
- Regulatory changes
- Economic slowdowns
`,

  future: `
Management is investing heavily in:

- Green Hydrogen
- Semiconductor Manufacturing
- AI-led transformation
- Renewable Energy
- Digital Engineering

These businesses could become significant growth drivers over the next decade.
`,

  report: `
# The Story of Larsen & Toubro

A complete investment narrative...
`,

  news: [
    "Won a major infrastructure contract",
    "Expanded renewable energy business"
  ],

  timeline: [
    {
      year: "1938",
      event: "Company founded by two Danish engineers"
    },
    {
      year: "1950",
      event: "Started manufacturing operations"
    },
    {
      year: "1990",
      event: "Expanded globally"
    },
    {
      year: "2025",
      event: "Focused on AI and green energy"
    }
  ],

  history: {
    origin_story:
      "Founded to solve India's engineering challenges.",

    milestones: [
      {
        year: "1938",
        event: "Founded"
      }
    ],

    strategic_importance: [
      "Infrastructure leadership",
      "Industrial capability"
    ],

    current_relevance:
      "Critical player in India's infrastructure growth."
  },

  financials: {
    company_name: "Larsen & Toubro",
    market_cap: 5400000000000,
    sector: "Industrials",
    industry: "Engineering & Construction",
    pe_ratio: 33.7,
    business_summary:
      "Diversified engineering and construction conglomerate."
  },
  future_sources: [
    "LT Annual Report 2026",
    "Investor Presentation Q4 FY26",
    "Management Discussion & Analysis"
    ],
};