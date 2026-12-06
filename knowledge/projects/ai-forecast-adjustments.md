---
id: ai-forecast-adjustments
title: AI automation skills for forecast adjustments
company: Glovo
industry: Delivery Platform
experience: Forecasting Analyst Intern, Global Operations / Supply Ops, Glovo (Mar – Sep 2026, Barcelona, Spain, on site)
category: Automation
on_site: true
page: project-ai-forecast-adjustments.html
tools: [LLM (Gemini), AI agent (OpenCode only), Prompt engineering, BigQuery (SQL), Python, GitHub]
sources: [projects/AI Skills for forecast adjsutments/Content.docx (written by Rémi, 30 Oct 2026; local only), projects/AI Skills for forecast adjsutments/Example.xlsx (the old Google Sheet, random values; local only), docs/CV website.md (Glovo summary), linkedin-glovo-description.md]
updated: 2026-12-06
---

# AI automation skills for forecast adjustments (Glovo)

## Summary
During the Glovo internship, Rémi created an AI skill, available to the whole forecasting team, that turns the week's forecast adjustments, written as sentences, into the import file of the company's forecasting tool. It replaced about 2 hours a week of manual entries in a Google Sheet.

## Context
Rémi was Forecasting Analyst Intern in Glovo's Supply Ops department for the PLECA market, forecasting weekly rider supply for 5 countries (South Poland, West Ukraine, Armenia, Georgia, Kyrgyzstan). The forecast was redone every week: at the start of the week the team analysed past performance and collected inputs from the local teams; at the end of the week it decided on adjustments and entered them.

## Problem
- Adjustments were entered in a Google Sheet with Apps Script, connected to BigQuery. For each zone: select the zone (the sheet then shows the current UTR by hour and day), type every adjusted value in a schedule grid (hour × day), click a button ("Add Adjustments") that saves the adjustments in another sheet, then start again with the next zone.
- At the end, the final sheet (Zone ID, day, hour start, hour end, new UTR) was exported into the company's forecasting tool.
- About 2 hours every week, very repetitive.
- The same adjustments were already written in sentences, because they are sent to the local teams and kept as a history.

## What I built
An AI skill shared with the forecasting team, hosted on GitHub, run with the AI agent OpenCode and the LLM Gemini (OpenCode only, no other agent; Gemini as the LLM: Rémi, 7 Dec 2026):
- UTR = Utilization Rate (Rémi, 7 Dec 2026): the forecast parameter these adjustments change, by zone, day and hour.
- The forecaster pastes the adjustment sentences already written for the local teams, e.g. "Increase UTR by 0.2 for Mon to Thu for LVI" or "Decrease UTR by 10% for weekends".
- The AI has access to the BigQuery table and a query to get the current values (current UTR); the query result comes as JSON to avoid hallucinations.
- It is also given JSON code to do the calculation (Rémi, 31 Oct 2026). It calculates the new value (current UTR + / − / × / ÷ depending on the request) and writes each parameter in a file: zone, days, hours, new UTR.
- Rémi used Python for the JSON file used by the AI agent (Rémi, 6 Dec 2026).
- A file of rules and examples gives the exact format the forecasting tool expects.
- For a big change, the AI asks for validation; when a request is unclear, it asks for details.
- At the end, the export with all the adjustments is ready as a final CSV: download it and export it into the forecasting tool.

The website shows a simulation ("How it started"): the forecaster has next week's adjustments in sentences on one screen (Lille: increase UTR by 0.2 for Mon to Fri, decrease by 10% for weekends, both from 10:00 to 14:00; Paris: increase by 0.2 for Mon to Thu from 10:00 to 12:00, decrease by 0.1 from 12:00 to 14:00; Marseille: increase by 5% for Fri and Sat from 10:00 to 14:00) and types them again, zone by zone, in the old Google Sheet (select the zone in a list, type every changed cell of the hour × day grid, click "Add Adjustments", look at the Export sheet with the saved adjustments, then back to the first sheet for the next zone). Only 10:00 to 13:00 is adjusted; the other hours shown (08:00, 09:00, 14:00, 15:00) keep their value. Lille's current UTR comes from Example.xlsx (random values), Paris's and Marseille's are made up. Part 2 shows the same sentences pasted into the AI skill and the export table it returns (same values).

## Results and impact
- About 2 hours a week of manual entries automated (the old process took about 2 h a week, per Rémi's document; the time the new process takes is not measured).
- Fewer errors: no values typed by hand, calculations from the real data, a fixed output format, validation on big changes.
- Available to the whole forecasting team.

## Users
The forecasting team (every forecaster, according to Rémi's document).

## Tools
LLM (Gemini), AI agent (OpenCode only), prompt engineering (the skill's rules and examples), BigQuery (SQL query), GitHub. Before: Google Sheets with Apps Script.

## Questions a recruiter might ask
- **Has Rémi worked with AI at Glovo?** → Yes: he created an AI skill that turns written forecast adjustments into the forecasting tool's import file, and built a forecasting web app with AI-generated analysis and a chatbot.
- **How does the AI avoid mistakes?** → It reads the current values from BigQuery through a query (JSON output), follows a file of rules and examples for the format, asks for validation on big changes and for details when a request is unclear.
- **What did it save?** → About 2 hours of manual entries every week.

## Open questions
- JSON: Rémi's document says the query result comes as JSON to avoid hallucinations; on 31 Oct he described JSON code given to the AI to do the calculation. Is it the same thing, or two things?
- Confirmed by Rémi, 7 Dec 2026: OpenCode only, with Gemini as the LLM (the page still lists "LLMs (Gemini, Claude)", for the General agent). The page explains "UTR" nowhere yet: UTR = Utilization Rate (Rémi, 7 Dec 2026), for the General agent.
- Time the new process takes (to state the time saved precisely), and how many zones a week.
- The "Impact" paragraph of Content.docx talks about VAT (copied from the VAT project): what should it say?
- The "How it started" simulation (zones Lille, Paris, Marseille and their sentences, Paris values) was written by Claude from the docx examples: to confirm. Zone IDs in the export (Lille 4, Paris 5) are illustrative. The zones are French cities on purpose (8 Nov 2026, user): Glovo does not operate in France, so the data stay anonymous.
