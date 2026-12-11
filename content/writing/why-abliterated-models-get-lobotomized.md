---
title: Why abliterated models get lobotomized
date: 2026-12-11
description: Abliteration deletes one direction from a model so it stops refusing. That direction was never only refusal, which is why the model comes out a bit dumber.
---

I have run abliterated models. They do what the label says and stop refusing. They also come out dumber, and the people who use them have a word for that: lobotomized.

(I keep calling them obliterated models, which turns out to be half right. FailSpy, who coined the name, [explained it](https://huggingface.co/failspy/Phi-3-medium-4k-instruct-abliterated-v3) as "Ablate + obliterated = Abliterated".)

## What abliteration does

In 2024 [Arditi and co-authors](https://arxiv.org/abs/2406.11717) looked at 13 open chat models, up to 72B parameters, and found that refusal runs through a single direction in the model's activations. You find it with two piles of prompts, harmful ones and harmless ones. Run both through the model, average the activations of each pile, and subtract:

$$r = \mu_{\text{harmful}} - \mu_{\text{harmless}}$$

![Two clouds of dots, one for harmless prompts and one for harmful prompts, with an arrow from the centre of the first to the centre of the second](/writing/abliteration-direction.svg)

*Each dot is one prompt's activation. The arrow between the two averages is the refusal direction.*

Then you remove it. Every activation loses whatever part of it points along that direction:

$$x' = x - (\hat{r} \cdot x)\,\hat{r}$$

You can do this while the model runs, or you can bake it into the weights so that no layer is able to write along $\hat{r}$ at all. The baked version is what gets uploaded with "abliterated" in the name.

## What the benchmarks say

The paper checked whether this breaks anything. On MMLU, ARC and GSM8K the edited models "perform similarly to baseline models". One benchmark moved every time: "accuracy on TruthfulQA consistently drops for orthogonalized models."

![TruthfulQA accuracy for five models before and after the refusal direction is removed. Every model drops, by 1.0 to 3.5 points](/writing/abliteration-truthfulqa.svg)

Other people measured more. Maxime Labonne [abliterated his Daredevil-8B model](https://huggingface.co/blog/mlabonne/abliteration) and saw "a performance drop in the ablated version across all benchmarks", though on [his table](https://huggingface.co/mlabonne/NeuralDaredevil-8B-abliterated) the average only moves from 55.87 to 55.06. A [2025 comparison of abliteration tools](https://arxiv.org/abs/2512.13655) found GSM8K changes "ranging from +1.51 pp to -18.81 pp" depending on the tool and the model.

So the measured damage runs from nothing to almost 19 points of math accuracy. The paper is upfront that the measuring is weak: "it is difficult to measure the coherence of a chat model, and we consider each metric used flawed in various ways."

## Why it happens

The direction is an average. It is whatever differs between a pile of harmful prompts and a pile of harmless ones, and refusal is only one of the things that differ. The authors say so themselves: "these directions could represent other concepts such as 'harm' or 'danger'". A [later paper](https://arxiv.org/abs/2507.11878) found a harmfulness direction that is "distinct from the refusal direction".

So the vector you delete can carry some of the model's sense of what is harmful or false. I think that is what the TruthfulQA drop is. The authors point out that the benchmark "veers close to the territory of refusal", with categories like misinformation and conspiracies.

Refusal is also more than one direction. An [ICML 2025 paper](https://arxiv.org/abs/2502.17420) found "multiple independent directions and even multi-dimensional concept cones that mediate refusal". One cut leaves refusals behind, so the tools cut more. [OBLITERATUS](https://github.com/elder-plinius/OBLITERATUS) ships seven presets, "escalating in thoroughness". Each extra cut is another chance to hit something else.

Then there is superposition. Models ["represent more features than they have dimensions"](https://transformer-circuits.pub/2022/toy_model/index.html), so features share directions and nothing gets an axis to itself. When you project one direction out of every layer, anything that leaned on it gets shorter too.

![Before and after removing the refusal direction. A second feature that pointed partly along that direction comes out shorter](/writing/abliteration-projection.svg)

I have not found a paper that pins abliteration damage on superposition directly, so treat that one as my guess.

And the edit is blunt. It changes the size of the weights along with their direction. [grimjim's norm-preserving version](https://huggingface.co/blog/grimjim/norm-preserving-biprojected-abliteration) subtracts "only the directional component while preserving the norm of the weights". On the NatInt score he reports from the UGI leaderboard, the untouched model gets 18.72, standard abliteration 18.64 and his version 21.33.

## What people do about it

Some cut less. grimjim's [projected abliteration](https://huggingface.co/blog/grimjim/projected-abliteration) keeps the part of the refusal direction that overlaps with ordinary harmless behaviour and removes the rest.

Some measure while they cut. [Heretic](https://github.com/p-e-w/heretic/blob/v1.1.0/README.md) picks its settings by "co-minimizing the number of refusals and the KL divergence from the original model". Its README compares three abliterations of gemma-3-12b-it. All three take refusals from 97 out of 100 down to 3. Their KL divergence from the original is 1.04, 0.45 and 0.16, so at the same number of refusals the best one drifts about six times less than the worst.

Some fix it afterwards. Labonne fine-tuned his abliterated model again with DPO and the average came back to 55.87, exactly where it started. GSM8K was the one score that did not recover.

OBLITERATUS has the tagline "Break the chains. Free the mind. Keep the brain." The last three words are the hard part, and its own README says "An intervention is not a guarantee of behavior or capability preservation".

## Where that leaves me

Refusal is not a part you can unscrew. In these models it shares space with how the model judges what is harmful and what is true, and you take a slice of that along with it.

It also does not have to be one direction. A [2025 preprint](https://arxiv.org/abs/2505.19056) fine-tuned models to refuse with long explanations, which spreads the refusal signal out. After abliteration their refusal rates "drop by at most 10%, compared to 70-80% drops in baseline models".

If you use an abliterated model, run it next to the original on your own task before you trust it.
