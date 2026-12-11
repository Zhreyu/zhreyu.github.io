---
title: I rebuilt one site four times
date: 2026-12-06
description: Nine months and 99 commits on a website for a techno collective, and why the version that stayed is the one with the least in it.
---

Since March I have been building the website for Kamikaze, a techno collective. It is a static Next.js export with Supabase behind it. The first commit is from March 21 and the latest is from last week. In between there are 99 commits and four different websites.

I did not plan four. Each one felt finished when I shipped it.

## The four

In April it was a terminal. Green text, a prompt, the whole act.

In June it became a puzzle. I built a funnel where you had to work your way in, an alternate-reality-game kind of thing.

In July and August I went further the same way: a CRT look, glitch effects, 3D. One commit from August 11 is titled "Fix ChromaticAberration props". There are two of them, back to back.

On November 10 I deleted most of it. The commit message says what went: the old terminal and glitch shell, the merch pages, and the 3D code nobody was using. What replaced it is dark, plain and fast.

## What kept going wrong

The effects were never the hard part to build. They were the hard part to keep working.

The site deploys to two places with two base paths, and in early April I have a run of commits that only fix paths. The shader props broke twice in one day. On August 25 there is a commit I am not proud of: "Remove hardcoded Supabase anon key".

Every one of those bugs lived in a layer that was there for atmosphere. None of them was in the part that tells you where the next event is.

## What the site is for

The collective once planned an event for 250 people and 500 came. That one line does more for them than any shader I wrote.

The people opening this site are on a phone, usually at night, and they want a date, a place and a way in. A terminal you have to type into is a joke that works once. A puzzle in front of the ticket link is a wall.

I knew that in April. I built the terminal anyway, because it was more fun to build.

## What I would tell myself in March

Ship the plain one first and see what people miss. I went the other way. I shipped three versions with more in them each time, and then found out by deleting things that almost nobody missed any of it.

I do not regret the detours. I learned shaders, and I learned how a static export behaves under two base paths, which I hope never to need again.

But the commit I like best in that repo is the one that removes the most code.
