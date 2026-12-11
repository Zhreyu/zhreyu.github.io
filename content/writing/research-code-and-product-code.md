---
title: Research code and product code are graded differently
date: 2026-03-15
description: What changed in how I write code when I moved from a neuroscience lab to a four-person team building a CMS.
---

In the summer of 2024 I was adapting EEG models in a computational neuroscience lab. Since December I have been one of four engineers building a headless CMS from the first commit. Both jobs are mostly Python or TypeScript in an editor. They do not feel like the same job.

The difference I keep coming back to is who is on the other end.

## In research, the reader is a metric

A training run does not care how it gets to the end. One of my scripts in the lab had a continue-on-error pattern: if a sample came in with the wrong shape, log it, skip it, keep going. That was the right call. A run that dies at hour nine because of one bad recording teaches you nothing.

What you cannot be sloppy about is the number. The clinical datasets were imbalanced, so plain accuracy flattered every model. Balanced accuracy and ROC-AUC were the numbers worth reporting.

The bugs were quiet too. Evaluation kept stalling and the GPU metrics looked fine. It was the data loader's worker count, a known PyTorch issue that is hard to see unless you profile for it. Nothing crashed. It just took longer and nobody complained, because nobody was waiting except me.

## In product, the reader is a person

Skipping a bad input is not an option when the input is somebody's document. The CMS auto-saves, and early on two saves could race. In a lab that is a flaky sample. In a product that is a person losing a paragraph. The fix was optimistic locking and a regression test, and I would not ship auto-save without both again.

I also built a small scripting language for the CMS so non-engineers could wire content together. What I learned is that the error messages are the product, more than the parser is. People read errors far more often than they write a correct expression the first time, so the error text is most of what they experience.

And product bugs come in classes. Our pages were slow because route resolution hit the database again and again in one render. I could have fixed queries one at a time forever. Deduplicating requests at the architecture level fixed all of them and made docs pages 4x faster.

## What carries over

Some habits moved with me.

Profile before guessing. The stalled evaluation and the slow pages were both invisible until I measured the right thing.

Do not hardcode what will change. In the lab I hardcoded a sampling rate and paid for it when the recordings got longer. In the CMS the routing schema touched every feature built after it, so getting it right early saved migrations later.

Accept uncertainty where it is honest. In a face clustering project I let the algorithm mark outliers as unknown. Downstream code handles "unknown" much better than a confident wrong answer. That holds in a product too.

## Which one I like more

I do not have a clean answer. Research lets you chase one question until it gives up. Product gives you a person who notices when you get it wrong, and I find that harder to ignore.

Right now I want the person.
