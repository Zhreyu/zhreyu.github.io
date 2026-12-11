---
title: Beauty Behind the Attention Mechanism
date: 2025-03-08
description: The math behind attention in large language models, from queries, keys and values to the scaling factor.
oldUrl: /blog/2025/Beauty-Behind-Attention/
---
## Introduction

Large language models (LLMs) like GPT and BERT are built around one idea, the attention mechanism. Attention is how the model figures out which parts of a sentence (or sequence) matter most for a given output. I think the math behind it is beautiful, and it is simpler than it looks.

## The intuition of attention

### Why attention is powerful

You are reading this post right now, and you are not trying to hold every single word in your head at once. That would be exhausting. You focus on some parts more than others, depending on what you need to understand next. Attention in a neural network does a similar thing. It gives more weight to the words or tokens that are most relevant to the current task.

### A simple example

Take a short sentence: "The cat sat on the mat." If you are trying to predict the next word, "cat" might be crucial for guessing "purr", while "mat" matters less in that context. A model that attends more strongly to "cat" can lean its prediction that way.

## The mechanics of attention: Q, K, V

### Query-key matching

Attention runs on queries (Q), keys (K) and values (V). I think of it like a search engine. The query is what you are searching for, something like "which word is most relevant here?". A key is a label or descriptor for each token in the sequence, and the model uses it to decide whether that token is relevant to the query. The value is the actual content the token carries, which is what you get back if it is relevant.

### Weighted sum of values

After matching queries against keys, the model uses the match scores to build a weighted sum of the corresponding values. A high score means the model pays a lot of attention to that token's value. A low score means it mostly ignores it.

## The math

The most common attention mechanism is called scaled dot-product attention. The core formula is:

$$
\text{Attention}(Q, K, V) \;=\; 
\mathrm{softmax}\!\Bigl(\frac{QK^\top}{\sqrt{d_k}}\Bigr)\;V.
$$

It has four pieces:

1. $QK^\top$ is the dot product step. It measures how similar each query is to every key.
2. $\tfrac{1}{\sqrt{d_k}}$ is the scaling factor.
3. softmax converts raw scores into weights that sum to 1.
4. We multiply those weights by $V$ to get the attended output.

### The dot product

A dot product takes two vectors, multiplies corresponding entries together, and sums the results. For each token's query $(Q_i)$ and key $(K_j)$:

$$
Q_i \cdot K_j \;=\; \sum_{m=1}^{d_k} Q_{i,m} \, K_{j,m},
$$

where $d_k$ is the vector dimension of the keys and queries. The two dimensions match so the vectors can be compared directly.

The bigger the dot product, the more aligned or similar the two vectors are. In language, that might mean certain words are more relevant to each other in context.

### Scaling factor $\frac{1}{\sqrt{d_k}}$ and why it matters

If each entry $(Q_{i,m})$ and $(K_{j,m})$ has mean 0 and variance 1, the dot product can grow on the order of $d_k$. For large $d_k$ the raw dot products get very large, and the softmax turns spiky. One token might dominate all the others. Mathematically:

$$
\mathrm{Var}(Q_i \cdot K_j) \;\approx\; d_k,
$$

so dividing by $\sqrt{d_k}$ keeps the variance of the scores closer to 1. That stabilizes the softmax so it doesn't blow up and become essentially one-hot.

In plain terms: with hundred-dimensional vectors and no scaling, the dot products get large and overshadow the subtle differences between them. You end up with attention that is too all-or-nothing. The $\sqrt{d_k}$ factor reins that in, so the model can consider multiple tokens at once instead of just one.

### Softmax for focused attention

Finally, we run:

$$
\mathrm{softmax}\!\Bigl(\frac{QK^\top}{\sqrt{d_k}}\Bigr).
$$

The softmax function exponentiates each score and normalizes them so they sum to 1:

$$
\mathrm{softmax}(z_i) \;=\; \frac{e^{z_i}}{\sum_j e^{z_j}}.
$$

The highest dot products get the largest weights and the smaller ones get lower weights. The model can focus on a handful of crucial tokens while still giving some attention to the others.

## Multi-head attention

### Splitting into multiple heads

Most modern Transformer architectures use multi-head attention. Each attention layer is repeated several times in parallel, and each copy has its own set of learned $(Q, K, V)$ transformations. The embedding is split into multiple chunks, called heads. Each head performs dot-product attention on its chunk of the vector.

I picture it as multiple sets of eyes, each looking for different patterns or relationships between words. One head might learn grammatical roles, another synonyms, another the broader topic.

### Combining the heads

After each head produces its own attended output, the Transformer concatenates the results and blends them with a learned linear layer. It is like collecting the opinions of several experts before reaching a conclusion.

## Why I find it beautiful

Attention is just a weighted sum based on dot-product similarities. Dividing by $\sqrt{d_k}$ keeps it stable and prevents runaway values in the softmax. That is the whole mechanism, and it lets models capture complex, context-dependent relationships in language without manual feature engineering.

Today's large language models wouldn't be nearly as effective without it.

## References

- Vaswani, A., et al. (2017). [*Attention Is All You Need*](https://arxiv.org/abs/1706.03762)  
- Bahdanau, D., et al. (2014). [*Neural Machine Translation by Jointly Learning to Align and Translate*](https://arxiv.org/abs/1409.0473)  
- Khan, S., et al. (2022). [*Transformers in Vision: A Survey*](https://arxiv.org/abs/2101.01169)  
- [*The Illustrated Transformer*](http://jalammar.github.io/illustrated-transformer/) (Jay Alammar Blog)  
- Devlin, J., et al. (2018). [*BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding*](https://arxiv.org/abs/1810.04805)
