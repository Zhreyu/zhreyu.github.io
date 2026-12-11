const e=`<p>QUID was my capstone at VIT-AP, done with three teammates and a faculty guide. The idea fits in one sentence: before you search, let a diffusion language model rewrite the query.</p>
<p>Short queries are a problem for dense retrieval. A query is a few words and a document is a few hundred, and they rarely land in the same part of the embedding space. The common fix is HyDE: ask an autoregressive model to write a fake answer and search with that. We asked what happens if the rewriting model is a masked diffusion model instead, LLaDA-8B, feeding the same BGE-M3 retriever.</p>
<p>We tested on four BEIR datasets, 1,321 queries in total.</p>
<h2>What worked</h2>
<p>On the two specialised corpora, it helped. On NFCorpus, nDCG@10 went from 0.2793 to 0.3002, a 7.5% gain. FiQA improved by 6.5%. Both were significant at p &lt; 0.001.</p>
<p>The odd part is how. HyDE adds about 12 times as many domain terms as QUID does. Our starting hypothesis was that expansion works by adding vocabulary. By that logic HyDE should have won everywhere. It did not, and QUID&#39;s expansions drifted 43% less from the original query. Staying close to what the person asked seemed to matter more than adding words.</p>
<h2>What did not</h2>
<p>HyDE won SciFact, by 7.0% over vanilla. So this is not a better method. It is a method that is better on some corpora.</p>
<p>Plain BM25 scored 0.3104 on NFCorpus. That is above our headline number, from an algorithm with no GPU.</p>
<p>Swapping in a different diffusion model, Dream-7B, under the same prompt made retrieval 22% worse than doing nothing. So the gain is not &quot;diffusion&quot;. It is something about how one model was trained, and we do not have a test that isolates what.</p>
<p>I wanted to gate expansion on the model&#39;s confidence, and expand only when it was sure. LLaDA&#39;s confidence scores averaged 0.0001. There was nothing to gate on.</p>
<p>A hybrid with BM25 came out 11.3% below QUID alone.</p>
<h2>The result in the title</h2>
<p>Diffusion has a knob that autoregressive models lack: the number of denoising steps. More steps means more compute, and I assumed more compute meant better expansions.</p>
<p>On the full NFCorpus, 8 steps scored 0.3104 at 342 ms per query. The 32-step setting we had used for the main benchmark scored 0.3000 and took 1,675 ms. A quarter of the steps, a fifth of the latency, and a better score.</p>
<p>I do not fully know why. My guess is that extra steps give the model room to wander away from the query, which fits the drift result. That is a guess.</p>
<h2>What I took from it</h2>
<p>The lesson I use most is not about diffusion. Early on we ran ablations on 100 queries because it was cheap. Several of those conclusions flipped on the full set. A hundred queries is enough noise to reverse an ordering, and I had been making decisions on it.</p>
<p>Now I run the full set before I believe a comparison, even when it is slow. And I write down the negative results the day they happen. They were the most useful part of this project and the easiest to leave out.</p>
`;export{e as default};
