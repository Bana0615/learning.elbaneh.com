---
title: Speed Up Data Analysis and Presentation Building
moduleNumber: 3
status: Completed
completedDate: "2026-12-31"
totalMinutes: 80
certificateUrl: "/certs/coursera/google-prompting-essentials/speed-up-data-analysis-and-presentation-building.pdf"
courseUrl: "https://www.coursera.org/learn/google-speed-up-data-analysis-and-presentation-building"
---

Course page: [Speed Up Data Analysis and Presentation Building on Coursera](https://www.coursera.org/learn/google-speed-up-data-analysis-and-presentation-building)

Challenge submission: [Course 3 Challenge on Coursera](https://www.coursera.org/learn/google-speed-up-data-analysis-and-presentation-building/assignment-submission/A9oAd/course-3-challenge)

## Overview

Covers using generative AI to manage, analyze, visualize, and present data: uncovering insights from spreadsheets, building visualizations, and turning those insights into a compelling presentation.

## Notes

- **Find the story in the data:** Use gen AI to pull patterns out of numbers and survey results faster, visualize key findings, and structure them into a clear presentation.

### Analyzing Spreadsheets & Data

- **Check tool & data rules first:** Not every gen AI tool accepts spreadsheet uploads (Google AI Studio works well with Google Sheets/Excel). Always check company policy before uploading confidential data—use public/anonymized datasets for practice.
- **Ask for formula & cleanup help:** Upload a sheet and ask step-by-step how to add calculated columns (e.g., average sales per customer) or label data clearly.
- **Prompt for relationships & trends:** Ask about correlations across specific columns (e.g., customer count, items available, total sales) to surface non-obvious patterns and hypotheses to investigate further.
- **Shrink the learning curve:** You don't have to memorize every formula, Python library, or R function. A few back-and-forth turns can point you to the right library and get a working forecast or analysis running in minutes instead of hours.

### Data Analysis Prompting Strategies

- **Match the task to model strengths:** Gen AI excels at text analysis (themes/tone in surveys), plain-language Q&A, scenario exploration, visual/chart analysis, and market research. For data augmentation (simulating rows on small datasets), always label synthetic data clearly and follow company policy.
- **Work around weak spots:** For rigorous stats or heavily structured crunching, ask the tool to recommend the right method and give step-by-step instructions rather than doing all the math itself.
- **Watch for silent hallucinations:** Spot-checking isn't enough on large datasets—a few rows out of 100 can still be fabricated. Cross-reference outputs wherever you can.
- **Clean data first:** Before analyzing, verify the dataset is up to date, accurate, complete, consistent, relevant, and bias-free. You can even paste a sample and ask AI to flag anomalies or formatting issues.
- **Ask open-ended questions:** Stay broad early on (e.g., "What story can this dataset tell?") so the model surfaces unexpected angles.
- **Use embedded BI/data tools:** Gemini in Sheets, Tableau Pulse, Looker Studio, and BigQuery data insights run right where your data already lives.
- **Decipher & debug formulas:** Paste an unfamiliar or broken spreadsheet formula and ask for a plain-English, step-by-step explanation—or steps to track down and fix a cell error.

### Using AI to Decipher Almost Anything

Treat gen AI as a personal translator for dense or unfamiliar material (and double-check outputs even more closely on topics you're new to):

- **Languages & idioms:** Translate text, define cultural terms, or explain idioms beyond literal word-for-word meaning.
- **Jargon:** Define technical terms simply and ask for concrete everyday examples.
- **Error messages:** Paste error codes or messages to learn what they mean, likely causes, and troubleshooting steps.
- **Code snippets:** Ask AI to explain unfamiliar code to a beginner, generate small scripts, or spot bugs (using tools like Colab or Gemini Code Assist). Always verify generated code before trusting it.
- **Charts & graphs:** Upload a visual to summarize trends, spot outliers, or check for correlations.

### Visualizing Data

- **Ask for chart options first:** Describe your dataset columns in plain language and ask which chart types best show the relationship you care about (plus why each one fits).
- **Use sample charts as references:** Upload a chart whose layout you like, first ask the model to describe what relationships it highlights, then give your own columns and ask how to adapt that chart style in Google Sheets.

### Building Presentations & Slide Visuals

- **Structure the story first:** Give your role and raw findings, then ask for a slide-by-slide outline listing each slide's topic, key talking points, and suggested visual (including an intro and call to action).
- **Be vivid with image prompts:** Specify size, color, position, setting, and style (photo, vector, sketch, watercolor) so generated visuals fit the deck.
- **Inspect & disclose AI images:** Check generated images carefully for awkward mistakes (like floating or unplugged cords) and add a disclosure whenever you use AI-generated visuals in your work.
- **Draft & tailor speaker notes:** Upload a slide (in a long-context tool like Google AI Studio) to generate multiple options for engaging speaker notes, then iterate for specific audiences (e.g., adjusting tone and priorities for a director or exec).
- **Practice with audio feedback:** Upload a recording of yourself presenting, state the tone you're aiming for (like confident and authoritative), and ask for specific notes on pacing and delivery. Save the prompt thread so you can keep practicing.
- **When to use chain-of-thought reasoning:** Language models struggle with problems that need quiet, multi-step thinking before answering (like writing math out on scratch paper). Having the model write its reasoning out step by step fixes a lot of those mistakes.

### Sampling Parameters (Fine-Tuning Outputs)

Controls available in tools like Google AI Studio that shape how the model picks the next word:

- **Temperature (creativity dial):** Lower (0.1-0.4) gives predictable, factual answers. Higher (0.8-1.0) produces more creative, varied outputs.
- **Top-k (fixed pool):** Limits choices to the top *k* most likely words (e.g., `top-k = 10`).
- **Top-p (dynamic pool):** Adjusts the candidate list based on probability mass (e.g., `top-p = 0.9` or `0.95`). Usually preferred over top-k—leave top-k at default when adjusting top-p.
- **Quick recipes:**
  - *Focused analysis* (summaries, data insights, code, docs): Low temperature (0.1-0.4), defaults for top-k/top-p.
  - *Creative brainstorming* (ideas, stories, marketing copy): High temperature (0.8-1.0), high top-p (around 0.95).
- Higher settings increase the risk of hallucinations, so always fact-check creative outputs.
