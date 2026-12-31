---
markset: 0
---

{.eyebrow}
Coral Reef Ventures

# Your tools track the work. Nothing tracks the product

:::grid{cols=4 .knows}
- Your tracker

  **What was done**
- Your wiki

  **What someone once wrote**
- Your repository

  **The code**
- {.missing}
  Missing

  **What your product is supposed to do today**
:::

{.lead}
We build open foundations and focused tools for the missing one.

***

{.eyebrow}
The problem

## Every change makes a decision. Most of them, nobody sees

::::columns{ratio="1:1" .unseen}
When people wrote the code, someone usually remembered why. Now agents write it, and each change settles small questions about what the product does.

Each answer looks reasonable. Hundreds of reasonable answers do not add up to one product.

**This is a debt, and it does not show up in the code.** It shows up when someone asks a simple question and nobody can answer it.

::col

{.small .muted}
Decisions like these, each made inside some other change:

{.decisions}
- Trial: 14 days → 30
- Retries: 3 → none
- Export limit: 1,000 rows
- Invite expires: 7 days → never
- “At least” → “above”
- Weekend reports: on
- Late fee: on by default
- Refund window: 30 → 14 days
::::

***

{.eyebrow}
What a team should be able to answer

## Four questions, on any day

:::grid{cols=4 .asks}
- {.intentset}
  **What is the product supposed to do?**

  In words anyone on the team can read, not only in code.
- {.streamlane}
  **Who decided that, and why?**

  A person, by name, rather than a line in a diff.
- {.intentset}
  **Does it still do it?**

  A test that exists is not a test that passed.
- {.driftline}
  **Did it help anyone?**

  That shows up after the release, far from the code that caused it.
:::

Today the answers are spread across the code, the tracker, the test runs and what users report. Putting them together takes an investigation.

***

{.eyebrow}
What we build

## Two open foundations. Two products

{.lead}
Markset and Intentset are open foundations: open source, for any team to adopt. Streamlane and Driftline are products: focused tools for coordinating work and learning from use.

{{products}}

{.note}
If your team wants to help shape Streamlane or Driftline, [ask about becoming a design partner](/get-involved/).

***

{.eyebrow}
How they fit

## From a promise to proof that it helped

{.lead}
Each step answers one of the four questions.

:::steps{.lifecycle .loop}
1. **Intent.** Decide what the product promises, the rules it keeps and why, and who owns each promise, before an agent starts. [Intentset]{.kicker .intentset}
2. **Execution.** Plan, prioritize and move each change forward, with people and agents on the same work. [Streamlane]{.kicker .streamlane}
3. **Verification.** See which promises have a check passing on this commit, and which have no check at all. [Intentset]{.kicker .intentset}
4. **Release.** Record what each release is meant to do for users, before it ships. [Driftline]{.kicker .driftline}
5. **Feedback.** Watch real users meet it, see where adoption stalls and why, and take what you learn back to intent. [Driftline]{.kicker .driftline}
:::

{.return}
What you learn from use becomes the next thing you promise.

{.foundation}
**Under every step, Markset.** The plans, records and reports agents write stay readable Markdown that people review. Intentset's records are already Markset documents.

{.note}
The five steps are a loop. None of the four requires another, so start where the pain is.

***

{.eyebrow}
Whitepaper

## Intent is the work: building software when agents write the code

{.lead}
When implementation costs little, the cost moves to deciding, proving and learning. The whitepaper sets out why products drift when code outruns review, why the tools teams already use leave the gap open, and how one reviewed account of what a product promises, kept with the code, closes it.

{.actions}
[[Read the whitepaper](/articles/intent-is-the-work/)]{.button .primary}

{.note}
Free to read, with no form and no sign-up.

***

{.eyebrow}
Why we exist

## Why we started Coral Reef Ventures

:::card{.origin}
We have been building software with agents for two years: repositories of hundreds of thousands of lines, documentation the agents kept up, deliberate architecture and automated quality gates. The agents kept getting better at writing code. Knowing what our product did kept getting harder.

Simple questions took an investigation. Does this behave the same everywhere? Who decided that, and why? Did this change break something we promised? The answers were spread across code, tickets, docs, support and analytics, and the decisions behind them had been made by different people and agents at different times.

So we started writing those decisions down where the agents work, and checking every change against them. We build our own products that way now, with agents doing the work and people deciding what it should be.

We started Coral Reef Ventures because every team building with agents will hit the same wall. The name is the idea: a reef is built by countless small builders, and it grows into one structure that lasts. Software built by many agents can too, when every part is built to the same intent.
:::

***

{.eyebrow}
Next steps

## Talk to us

{.statement}
We are looking for design partners, funding and advisors. Tell us who you are and what you have in mind.

{.actions}
[[Take part](/get-involved/)]{.button .primary}

{.contact}
Or write to [hello@coralreefventures.com](mailto:hello@coralreefventures.com).
