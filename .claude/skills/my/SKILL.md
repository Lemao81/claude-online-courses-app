---
name: my
description: "Run one of the user's shortcut commands: idea, answers, coa, moveon."
disable-model-invocation: true
argument-hint: "idea: <text> | answers [<part>] | coa | moveon"
---

The user typed `/my $ARGUMENTS`. Match its first word to one command below and run it; that command is the whole task.

- `idea: <text>` → append `<text>` to `IDEAS.md` in the repo root as one bullet (`- YYYY-MM-DD: <text>`). Confirm in one line.
- `answers [<part>]` → append your last response before this command, or only the `<part>` of it the command names, as Markdown, to `ANSWERS.md` in the repo root. Start the entry with a line holding the current timestamp (`## YYYY-MM-DD HH:MM`).
- `coa` → commit all changes.
- `moveon` → move on with the plan per `docs/references/move-on-with-the-plan.md`.

When no command matches, list the commands above and stop.
