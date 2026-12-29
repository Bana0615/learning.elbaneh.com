---
title: Start Writing Prompts like a Pro
moduleNumber: 1
status: Completed
completedDate: "2026-12-29"
totalMinutes: 74
certificateUrl: "/certs/coursera/google-prompting-essentials/start-writing-prompts-like-a-pro.pdf"
courseUrl: "https://www.coursera.org/learn/google-start-writing-prompts-like-a-pro"
---

Course page: [Start Writing Prompts like a Pro on Coursera](https://www.coursera.org/learn/google-start-writing-prompts-like-a-pro)

## Overview

Covers a practical 5-step prompting framework that works across tools and models. If a prompt doesn't give you what you need on the first try, the focus is on evaluating the output and iterating until it does.

## Learning Objectives

1. Define prompting in reference to generative AI tools.
2. Recognize and apply the prompting framework (task, context, references, evaluate, iterate) to create effective prompts.
3. Understand the importance of evaluating outputs and refining prompts as key to receiving the outputs you want.
4. Identify multimodal prompting strategies.
5. Understand the importance of maintaining a human-in-the-loop approach to prompting generative AI.
6. Understand the ethical risks when prompting generative AI, including bias, and develop a responsible prompting practice.
7. Identify AI limitations, recognize when they can occur, and apply strategies to mitigate them.

## Notes

### 5-Step Prompting Framework (TCREI)

Mnemonic: **T**houghtfully **C**reate **R**eally **E**xcellent **I**nputs.

1. **Task:** State clearly what you want the model to do, plus a **persona** (role/audience perspective) and an **output format** (list, table, paragraphs).
2. **Context:** Give background details like goals, why the task matters, and what you have already tried. Context is often the longest part of a prompt.
3. **References:** Include 2-5 labeled examples (text, images, or audio) to anchor style and accuracy.
4. **Evaluate:** Check the output for accuracy, bias, relevance, and consistency before using it. Running the same prompt twice can give different results.
5. **Iterate:** **ABI** (Always Be Iterating). Refine and clarify the prompt until the output hits the mark.

### Structuring References

- **Transitional phrases:** Signal where material starts (e.g., "Refer to these materials," or "Use the following examples").
- **Headings:** Label distinct examples or sections clearly.
- **XML-style tags:** Wrap complex or multiple references (e.g., `<example01>...</example01>`) so boundaries are unmistakable.
- **Markdown tags:** Use symbols like `**bold**` or `_italic_` to preserve formatting in plain-text prompts.

### Four Iteration Methods

Iterate in the same chat so the model keeps earlier context and builds on it:

1. **Revisit the framework:** Check if you missed a clear task, persona, format, context, or references.
2. **Break it into shorter prompts:** Split one big request into a sequence of smaller steps.
3. **Tweak phrasing or switch to an analogous task:** Say what you mean a different way, or reframe the angle (e.g., ask from a customer's perspective).
4. **Introduce constraints:** Add limits (audience, length, format, budget, or category) to narrow broad answers into specific ones.

### Iteration Tips

- Start by brainstorming if you aren't sure where to go yet.
- Make the task more specific and add 3-4 sentences of extra context when outputs feel generic.
- Ask the tool to expand on a single step, suggest an organizer format (like a spreadsheet), or say "Do you have questions for me?" to surface missing details.

### Multimodal Prompting

Modalities are input formats like text, images, or audio. Multimodal prompting combines two or more in the same prompt (for example, turning a photo of fridge ingredients into recipes, or using brand logos plus text to draft an event visual).

- **Still use TCREI:** Be explicit about how each modality should be used, call out constraints (e.g., ignore packaged goods in the photo), and double-check the output closely.
- **Check tool support:** Not every tool accepts audio, images, or every file type.
- **Watch the limits:** Models can still struggle with abstract ideas, complex modality combos, and exact counting.

### Responsible Prompting & AI Limitations

Always keep a **human-in-the-loop** approach: verify AI outputs before using or sharing them.

- **Biases and stereotypes:** Specify diverse/inclusive details up front, and call out stereotypes directly when iterating so the model corrects them.
- **Hallucinations (false outputs):** Fact-check with search or experts, cross-reference across tools, and avoid baked-in false premises (e.g., asking why Toronto is Canada's capital can lead the model to make up an answer).
- **Inconsistencies and figurative language:** Skip idioms like "think outside the box" and use literal phrasing, clearer context, and representative references.
- **Workplace checklist:** Confirm AI fits the task, get approval before using it on client or company work, check privacy/security (public vs. enterprise tools), review every output, and disclose your use of AI.
- **Clear memory periodically:** Starting fresh protects privacy, stops old assumptions or bias from carrying over, and helps troubleshoot stuck outputs.
