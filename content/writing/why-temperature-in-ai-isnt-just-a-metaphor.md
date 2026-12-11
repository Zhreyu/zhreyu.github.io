---
title: Why 'Temperature' in AI Isn't Just a Metaphor
date: 2025-10-18
description: The temperature setting in an AI model is the same temperature that appears in Boltzmann's physics, and the softmax formula shows it.
oldUrl: /blog/2025/Why-'Temperature'-in-AI-Isn't-Just-a-Metaphor/
---
## Introduction

People say "let's increase the temperature" when they want their AI model to sound more creative. It sounds like a figure of speech, as if we were heating the model up until it starts dreaming.

I assumed it was a metaphor. It is actual physics that ended up inside machine learning. Turning up the temperature on a model works a lot like shaking up atoms in a hot gas.

## A quick detour to physics class

In the 1800s Ludwig Boltzmann, a man obsessed with how particles behave, gave us this formula:

$$
p(\text{system } i) = \frac{\exp(-\beta E_i)}{\sum_j \exp(-\beta E_j)}
$$

Where:
- $E_i$ = energy of state $i$
- $\beta = 1 / kT$ (the inverse temperature)
- $k$ = Boltzmann constant
- $T$ = absolute temperature

At low temperature the system prefers the lowest-energy state. It is stable and predictable. At higher temperatures it starts exploring other possibilities and gets more chaotic.

### Example: people and chairs

Imagine a room with ten people and two chairs.

When it's cold, the first two people who sit down stay put. No one wants to move. The system is calm and low energy.

As the room warms up, people start shifting around. Someone stands, someone else sits. The overall situation looks the same (two people sitting), but who is sitting keeps changing.

When it's really hot, everyone is moving constantly. The scene becomes unpredictable, and many possible arrangements happen over time.

That is what Boltzmann captured. Temperature increases randomness by letting the system explore more configurations instead of staying stuck in one.

## The same formula inside AI models

When your model tries to predict the next word, it assigns a score, called a logit, to every possible word. Then it converts those scores into probabilities with the softmax function:

$$
P_i = \frac{e^{\text{logit}_i / T}}{\sum_j e^{\text{logit}_j / T}}
$$

That is the Boltzmann distribution, written in machine learning notation.

## Temperature sets how wild the model gets

At low T (say 0.2) the model gets cautious. It always picks the safest word.

> *"The cat sat on the mat."*  
> Predictable and boring.

At medium T (around 0.8):

> *"The cat sat on the window ledge, watching the rain."*  
> Still makes sense, but more expressive.

At high T (like 1.5):

> *"The cat orchestrated a revolution against the vacuum cleaner."*  
> Chaotic genius energy.

## Visualizing the heat

Say we have these initial logit scores for possible next words: cat (2.8), dog (2.0), bird (1.5), fish (1.0), mouse (0.5), and other (0.0). Here is how different temperatures reshape the probability distribution.

![Temperature Comparison](/writing/temperature_comparison.webp)
<!-- *How temperature reshapes probability distribution: Low (T=0.2) creates a sharp spike where "cat" dominates at 73%, Medium (T=0.8) balances things out with "cat" at 38%, and High (T=1.5) flattens everything to near-equal probabilities around 20-25%.* -->

At low temperature (0.2) the model is highly confident. "Cat" dominates with 73.1%. The distribution is sharp and spiky, like a frozen crystal where particles barely move.

At medium temperature (0.8) things are more balanced. "Cat" drops to 37.8%, "dog" rises to 27.8%, and several options get reasonable consideration. It's like a warm cup of tea, with gentle movement that is still structured.

At high temperature (1.5) the distribution is nearly flat. "Cat" is only 24.5%, barely ahead of "dog" at 20.2%. The model is willing to take creative risks. This is the boiling chaos end.

![Temperature Evolution](/writing/temperature_curve.webp)
<!-- *Continuous evolution of probabilities as temperature increases: watch how the dominant option loses its advantage and all curves converge toward equality.* -->

This curve shows the transition is continuous. As temperature rises from 0.1 to 2.0, the top choice gradually loses its lead while the underdogs gain ground.

![Temperature Entropy](/writing/temperature_entropy.webp)
<!-- *Entropy (randomness) increases with temperature: from frozen crystal (0.2) to balanced equilibrium (1.0) to boiling chaos (2.0).* -->

The entropy curve puts a number on it. Randomness increases with temperature. Low temperature means low entropy, so the system is predictable. High temperature means high entropy, so anything can happen.

Atoms behave the same way. Cold atoms are neatly aligned and barely move. Hot atoms have high energy and go everywhere.

| Temperature | Behavior | Analogy |
|-------------|----------|---------|
| 0.2 | Deterministic | A frozen crystal |
| 1.0 | Balanced | Warm cup of tea |
| 2.0 | Random | Boiling chaos |

## The universe loves balance (and so does AI)

At low temperature the system, or the model, seeks equilibrium. It picks what's most likely, just like atoms resting in their lowest-energy state.

So every time you move the temperature knob, you are applying Boltzmann's law. It is the same law that explains why stars burn and why ice melts. Now it also explains why your model sometimes says "quantum kittens are revolutionizing linguistics".

## Closing thought

Next time you see "temperature = 0.7" in a prompt or config file, remember where it comes from. We have been using the math of molecules to make machines dream. I find that kind of beautiful.

## References

- Boltzmann, L. (1872). *Further Studies on the Thermal Equilibrium of Gas Molecules*
- Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning*. MIT Press
- Alammar, J. [*The Illustrated Softmax*](https://jalammar.github.io/softmax/)
- Olah, C. *Neural Networks, Softmax, and Temperature*
