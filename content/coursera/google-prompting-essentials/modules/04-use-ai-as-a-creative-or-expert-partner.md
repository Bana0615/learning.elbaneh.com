---
title: Use AI as a Creative or Expert Partner
moduleNumber: 4
status: Completed
completedDate: "2026-12-31"
totalMinutes: 117
certificateUrl: "https://www.coursera.org/account/accomplishments/verify/VPOGSB8YCPBZ"
courseUrl: "https://www.coursera.org/learn/google-use-ai-as-a-creative-or-expert-partner"
---

Course page: [Use AI as a Creative or Expert Partner on Coursera](https://www.coursera.org/learn/google-use-ai-as-a-creative-or-expert-partner)

## Overview

Uses advanced prompting techniques like prompt chaining, chain-of-thought reasoning, multimodal prompting, and personalized AI agents to turn abstract ideas into step-by-step solutions and get expert role-play feedback.

## Learning Objectives

1. Understand and apply prompt chaining, including chain of thought prompting, for complex tasks.
2. Understand and apply meta-prompting for advancing your prompting skills.
3. Understand prompt versioning and the benefits of saving and reusing your prompts over time.

## Notes

- **Complex projects & matching:** Upload background docs (resume, CV, published work) so the model can filter opportunities or untangle dense requirements against your actual profile. Also covers conversational iteration, building personalized AI agents, and saving prompts in a reusable library.

### Prompt Chaining

**Prompt chaining** links a sequence of interconnected prompts in one thread so each output becomes the building block for the next step (like assembling a jigsaw puzzle piece by piece).

- **Chaining vs. iterating:** Iterating tweaks a single prompt to improve one answer. Chaining uses the approved answer to move forward to the next, bigger task (e.g., tagline -> back-cover blurb -> 6-week promo plan, or summarize missed emails -> pull urgent issues -> brainstorm solutions).
- Works best in tools with a long context window so earlier inputs and decisions stay in working memory.
- **Chain-of-Thought (CoT):** Ask the model to "explain your reasoning" or "go step by step" (like showing your work in math). Useful for constraints, budgets, and spotting exactly where a line of thinking went off track.
- **Tree-of-Thought (ToT):** Ask the model to explore multiple branching paths at once (e.g., three experts pitching step by step) and backtrack if a branch stalls. Works well for abstract problems like story plotting or design exploration—and can be combined with CoT.
- **Re-enter context when needed:** If a tool doesn't retain earlier messages, paste the approved output from step 1 into step 2 manually. Some newer models also trigger CoT/ToT automatically.
- **Thought partner for big drafts:** Feed in long work (like a full manuscript) to critique structure and spot connections you'd miss, or generate a quick outline/first draft as a starting point and refine it in your own voice.

### Meta-Prompting

Using gen AI to design or improve your prompts ("automatic prompt engineering").

**Prompt generation strategies (from scratch):**
- **Direct generation:** Ask outright for a prompt to accomplish a task (e.g., "Generate a prompt to help write a job offer letter").
- **Template request:** Ask for an outline listing the key elements a prompt for your task should include.
- **Image / text reference:** Attach a sample image or document and ask for a prompt that recreates its style or explains its core ideas.
- **Meta-prompt chaining:** Break the drafting of a complex prompt into smaller sub-prompts.

**Prompt refinement strategies (improving an existing prompt):**
- **Leveling up:** Ask how to rewrite your prompt to get stronger, more memorable, or more specific results.
- **Remixing:** Combine multiple drafts into one super-prompt that keeps the best context from each.
- **Style swap:** Ask the model to rewrite your prompt with a different mood or tone (e.g., more vivid or expressive).

### Prompt Versioning & Prompt Libraries

- **Prompt versioning:** Track changes to your best prompts over time instead of starting from scratch each time. Keep a proven base prompt and swap only the task, audience, tone, or references as needed.
- **Personal prompt library:** Name and save reliable prompts (either inside your AI tool or in your own doc/repo) so you can reuse them fast—like a repeatable email template or FAQ generator tuned per audience.
- **Society-centered AI:** Involve the people and communities affected by a problem early in designing AI solutions. Diverse perspectives lead to better outcomes at a community level, not just for individual users.

### Working with AI Agents

Unlike single-turn chatbots, **AI agents** can connect to tools (email, calendar, docs) and handle multi-step workflows under your oversight.

- **Three core parts:** **Models** (plan tasks from patterns), **Permissions** (guardrails controlling what tools/actions are allowed), and **Goals** (the broad objective).
- **The agent loop:** Analyze -> Act -> Observe -> repeat until the goal is done.
- **Risk & reversibility:** Before delegating, weigh the cost of a mistake (risk) and how easy it is to undo (reversibility). Keep a tight human-in-the-loop for high-risk or irreversible actions (like sending public posts or making purchases).
- **Best practices:** Give a clear, specific goal, grant only the narrowest permissions needed (no blanket access), evaluate every output, and start with small, low-risk tasks.
