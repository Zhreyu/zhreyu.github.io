---
title: Eight steps beat thirty-two
date: 2026-08-09
description: What I learned from QUID, a capstone project that used a diffusion language model to expand search queries, including the parts that did not work.
---

QUID was my capstone at VIT-AP, done with three teammates and a faculty guide. The idea fits in one sentence: before you search, let a diffusion language model rewrite the query.

Short queries are a problem for dense retrieval. A query is a few words and a document is a few hundred, and they rarely land in the same part of the embedding space. The common fix is HyDE: ask an autoregressive model to write a fake answer and search with that. We asked what happens if the rewriting model is a masked diffusion model instead, LLaDA-8B, feeding the same BGE-M3 retriever.

We tested on four BEIR datasets, 1,321 queries in total.

## What worked

On the two specialised corpora, it helped. On NFCorpus, nDCG@10 went from 0.2793 to 0.3002, a 7.5% gain. FiQA improved by 6.5%. Both were significant at p < 0.001.

The odd part is how. HyDE adds about 12 times as many domain terms as QUID does. Our starting hypothesis was that expansion works by adding vocabulary. By that logic HyDE should have won everywhere. It did not, and QUID's expansions drifted 43% less from the original query. Staying close to what the person asked seemed to matter more than adding words.

## What did not

HyDE won SciFact, by 7.0% over vanilla. So this is not a better method. It is a method that is better on some corpora.

Plain BM25 scored 0.3104 on NFCorpus. That is above our headline number, from an algorithm with no GPU.

Swapping in a different diffusion model, Dream-7B, under the same prompt made retrieval 22% worse than doing nothing. So the gain is not "diffusion". It is something about how one model was trained, and we do not have a test that isolates what.

I wanted to gate expansion on the model's confidence, and expand only when it was sure. LLaDA's confidence scores averaged 0.0001. There was nothing to gate on.

A hybrid with BM25 came out 11.3% below QUID alone.

## The result in the title

Diffusion has a knob that autoregressive models lack: the number of denoising steps. More steps means more compute, and I assumed more compute meant better expansions.

On the full NFCorpus, 8 steps scored 0.3104 at 342 ms per query. The 32-step setting we had used for the main benchmark scored 0.3000 and took 1,675 ms. A quarter of the steps, a fifth of the latency, and a better score.

I do not fully know why. My guess is that extra steps give the model room to wander away from the query, which fits the drift result. That is a guess.

## What I took from it

The lesson I use most is not about diffusion. Early on we ran ablations on 100 queries because it was cheap. Several of those conclusions flipped on the full set. A hundred queries is enough noise to reverse an ordering, and I had been making decisions on it.

Now I run the full set before I believe a comparison, even when it is slow. And I write down the negative results the day they happen. They were the most useful part of this project and the easiest to leave out.
