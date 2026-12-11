---
title: The model was the easy part
date: 2026-01-18
description: Notes on a Ghibli-style image generator that reached 44 countries and 6,000 images, where the model took days and everything in front of it took the rest.
---

In April 2024 I put an image generator on the internet. It ran a FLUX model I had fine-tuned for Ghibli-style images. Before I shut it down it had transformed more than 6,000 images for people in 44 countries. The repo is retired now, so I went back through the commit history to see where the time had gone.

It did not go where I expected.

## Four days of one file

The first commit is `Create app.py` on April 1. The next three days are almost entirely commits called `Update app.py`. That file is a FastAPI server wrapped around a FLUX pipeline with a style LoRA. Getting it to produce a good image was the fun part.

Then I had a URL that ran a diffusion model on a GPU for anyone who asked.

## April 5

The commits on April 5 are a different kind of work. Almost none of them touch the model.

That day I deleted the backend files I no longer needed and put a Cloudflare Worker in front of the server as a proxy. The Worker got auth. It got uploads to R2, so the GPU box stopped holding images. It got file size validation, because people will send you anything.

And it got a rate limiter, three times. The first version went in on April 5. The same day I rewrote it around one shared store. The next day I changed what counts as "one user" again and added the User-Agent to the key, because IP alone was not telling people apart well enough.

I rewrote the rate limiter more times than I touched the sampler.

## What I would do first next time

The order was backwards. I built the expensive thing, exposed it, and only then asked who was allowed to call it and how often.

Next time the proxy comes first. Auth, a size limit and a rate limit are an afternoon of work when nothing is on fire. They are a bad night when the GPU bill is already running.

The other thing is smaller and more embarrassing. The last commit in the repo is from July, months later: "extract hardcoded values to env vars". The config was in the code the whole time the service was live.

## Why I still think about it

Nothing here is hard. A proxy, a bucket and a counter are not research. But they were most of the work, and they decided whether the thing stayed up.

I have seen the same split on every model-backed project since. The model is a day or a week. The part where strangers use it is the rest.
