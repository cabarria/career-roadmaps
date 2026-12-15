---
name: session-handoff
description: Write a short handoff note (HANDOFF.md) at the end of a coding session so a later session or another agent can resume. Records what was done, what is in progress or uncommitted, the current branch and open pull requests, and the next step. Use when asked to hand off, wrap up the session, save session state, or write handoff notes.
argument-hint: "[extra context to include]"
---

# Write a session handoff

Run from the root of the checkout you worked in. Each linked worktree has its own root, so each gets its own note. The note describes the state right now: overwrite the previous `HANDOFF.md`, do not append.

Gather facts, never guess. The session itself supplies what was done and what comes next; git and `gh` supply the rest.

## Steps

1. Read the state. These commands change nothing:

   ```
   git branch --show-current
   git status --short --branch
   git stash list
   git log --oneline -5
   gh pr list --author @me --state open --json number,title,headRefName,isDraft,url
   ```

   - Detached HEAD: use `git rev-parse --short HEAD` and say so.
   - The first line of `git status --short --branch` shows the upstream and any ahead or behind count; with no upstream, write "no upstream".
   - If `gh` is missing, signed out or offline, write `unknown (gh unavailable)` for the pull requests. Never write "none" for a lookup that did not run.
2. Write `HANDOFF.md` at the repository root with the template below. Keep it under 40 lines.
   - Done: outcomes, not a play-by-play.
   - In progress: every modified or untracked path that matters, with what is missing. Group by folder past 10 files. Include stashes.
   - Next step: one concrete action to start with: a command, a file or a failing test.
   - Notes: blockers, decisions and what was tried and failed. Leave it out when empty.
   - Use repository-relative paths. Never write tokens, credentials, environment values or machine-specific paths.
   - Anything the user passed as an argument goes into Notes.
3. Do not commit, stage, stash, push, clean up or change code. Run `git check-ignore -q HANDOFF.md`. If the note is not ignored, say so and suggest adding `/HANDOFF.md` to `.gitignore`; do not edit it unasked.
4. Reply with the path and the next step in one line.

## Template

```
# Handoff: <yyyy-mm-dd hh:mm>

**Branch:** `<branch>` at `<short sha>` (upstream `<name>` | no upstream; <n> unpushed commits)
**Open PRs:** #<n> <title> (<draft|ready>) <url> | none | unknown (<reason>)

## Done
- <outcome>

## In progress / uncommitted
- `<path>`: <state and what is missing>
- Stashes: <n, with the first line of each> | none

## Next step
<one concrete action>

## Notes
- <blocker, decision or dead end>
```

## Resuming

A new session reads `HANDOFF.md`, then checks it against `git status` and `git log` before acting. If they disagree, trust git and tell the user what changed.
