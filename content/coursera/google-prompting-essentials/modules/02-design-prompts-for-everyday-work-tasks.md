---
title: Design Prompts for Everyday Work Tasks
moduleNumber: 2
status: Completed
completedDate: "2026-12-31"
totalMinutes: 85
certificateUrl: ""
courseUrl: "https://www.coursera.org/learn/google-design-prompts-for-everyday-work-tasks"
---

Course page: [Design Prompts for Everyday Work Tasks on Coursera](https://www.coursera.org/learn/google-design-prompts-for-everyday-work-tasks)

## Overview

Focuses on practical prompts for everyday work tasks: summarizing long text (like research papers), writing better emails, brainstorming, building schedules, and taking meeting notes.

## Learning Objectives

1. Apply the prompting framework to draft text content, help with brainstorming, create tables and timelines, and summarize lengthy text.
2. Apply prompting strategies to adjust the particular tone and style of text output.
3. Understand the benefits of long context windows.

## Notes

- **Conversational reading:** Upload a long paper or document, ask for the key points first, and follow up on specific details you're curious about.
- **Start from your to-do list:** Instead of asking "what can I do with AI?", look at what you are already doing today (emails, summarizing, brainstorming, research, project kickoffs) and ask where AI can help kick it off.
- **Drafting emails & shifting tone:** Include persona, context, exact changes/details, length, and tone (e.g., short and skimmable). Once you have a solid draft, iterate in the same chat to rewrite the exact same facts for a different audience—like turning a professional staff memo into a fun, casual member update. Always double-check that the details stay factual.

### Tone & Style

Gen AI uses **contextual understanding** (audience, linguistic cues, user preferences, and references) to shape tone and style. Give directions like you're directing an actor: the clearer the cue, the better the voice.

- **Be specific in the task:** Swap vague labels for concrete descriptions—for example, "witty banter" instead of "humorous," "like talking to a friend" instead of "casual," or "like a kindergarten teacher explaining it" instead of "simple."
- **Add language constraints:** Call out what to avoid (e.g., "skip jargon unfamiliar readers won't know").
- **Include tone references:** Drop in a writing sample or describe a target style up front (or edit the first draft yourself and feed it back as a reference).
- **Iterate on voice:** If the output feels flat or off-brand, layer in sharper descriptors, audience details, and emotional framing in the same chat.
- **Brainstorming & timelines:** Use TCREI to generate launch plans, icebreakers (even personalized with fun facts), or marketing ideas. Treat iteration like a conversation—once the broad outline works, narrow or expand it with follow-ups (e.g., adapting ideas for a global audience).
- **Tables & schedules:** Specify exact columns and constraints up front (shifts per day, no back-to-back clopening, balanced totals), then export straight to Sheets for formulas or tweaks. Anonymize sensitive info (e.g., Employee 1-10 instead of real names) and follow company data policies.

### Gemini for Google Workspace

Use the **Ask Gemini** side panel directly inside Gmail, Docs, Sheets, Slides, Drive, and Meet so you don't have to copy-paste between tabs:

- **Summarize & analyze:** Pull key points from long email threads, Docs, Slides, or Drive files.
- **Docs & Gmail ("Help me write"):** Draft from scratch or highlight existing text to sharpen tone, expand, or trim.
- **Summarizing docs & meeting minutes:** Rewrite dense text (like a long return policy) into clear numbered steps. For meeting transcripts from Meet, iterate on structure—switching from speaker-grouped summaries to topic-grouped sections with attributed takeaways and clearly assigned action items makes notes much easier to act on.
- **Sheets:** Build custom templates, format tables, visualize data, and spot trends inside the spreadsheet.
- **Slides:** Generate custom visuals directly on a slide deck.
- **Meet:** Generate custom call backgrounds, improve lighting/audio/video quality, and turn on translated captions.

### Long Context Windows & Summarizing Reports

A **long context window** lets a model process large amounts of information (more **tokens**—the text building blocks models read, from a character to parts of words) across formats at once. It also acts like working memory within the same chat thread, though closing the thread resets it.

- **Use the right tool:** Tools like Google AI Studio support long documents (and let you name saved prompts for reuse). Check model token limits first.
- **Chunking workaround:** If a tool doesn't support long inputs, paste the document in chunks, summarize each chunk, then ask it to summarize the summaries.
- **Reference pairs:** Include both a sample document and its ideal summary so the model matches the exact style and depth you want.
- **Tailor the explanation:** Combine a summary prompt with a persona or audience (e.g., "for a small business owner" or "9th-grade reading level").
- **Sanity-check summaries against what you know:** Large inputs increase the chance of misinterpretations or hallucinations. Compare themes against manual work, past results, or a subject-matter expert.
- **Chain of density prompting:** Ask for a sequence of increasingly concise summaries (or run them step by step down to a single sentence). Stepping through each pass helps catch hallucinations, shows what got trimmed, and works in reverse if you need more detail.
