const e=`<h2>Introduction</h2>
<p>People say &quot;let&#39;s increase the temperature&quot; when they want their AI model to sound more creative. It sounds like a figure of speech, as if we were heating the model up until it starts dreaming.</p>
<p>I assumed it was a metaphor. It is actual physics that ended up inside machine learning. Turning up the temperature on a model works a lot like shaking up atoms in a hot gas.</p>
<h2>A quick detour to physics class</h2>
<p>In the 1800s Ludwig Boltzmann, a man obsessed with how particles behave, gave us this formula:</p>
<span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mtext>system </mtext><mi>i</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><mi>exp</mi><mo>⁡</mo><mo stretchy="false">(</mo><mo>−</mo><mi>β</mi><msub><mi>E</mi><mi>i</mi></msub><mo stretchy="false">)</mo></mrow><mrow><munder><mo>∑</mo><mi>j</mi></munder><mi>exp</mi><mo>⁡</mo><mo stretchy="false">(</mo><mo>−</mo><mi>β</mi><msub><mi>E</mi><mi>j</mi></msub><mo stretchy="false">)</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">p(\\text{system } i) = \\frac{\\exp(-\\beta E_i)}{\\sum_j \\exp(-\\beta E_j)}</annotation></semantics></math></span>
<p>Where:</p>
<ul>
<li><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>E</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">E_i</annotation></semantics></math></span> = energy of state <span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>i</mi></mrow><annotation encoding="application/x-tex">i</annotation></semantics></math></span></li>
<li><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>β</mi><mo>=</mo><mn>1</mn><mi mathvariant="normal">/</mi><mi>k</mi><mi>T</mi></mrow><annotation encoding="application/x-tex">\\beta = 1 / kT</annotation></semantics></math></span> (the inverse temperature)</li>
<li><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span> = Boltzmann constant</li>
<li><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi></mrow><annotation encoding="application/x-tex">T</annotation></semantics></math></span> = absolute temperature</li>
</ul>
<p>At low temperature the system prefers the lowest-energy state. It is stable and predictable. At higher temperatures it starts exploring other possibilities and gets more chaotic.</p>
<h3>Example: people and chairs</h3>
<p>Imagine a room with ten people and two chairs.</p>
<p>When it&#39;s cold, the first two people who sit down stay put. No one wants to move. The system is calm and low energy.</p>
<p>As the room warms up, people start shifting around. Someone stands, someone else sits. The overall situation looks the same (two people sitting), but who is sitting keeps changing.</p>
<p>When it&#39;s really hot, everyone is moving constantly. The scene becomes unpredictable, and many possible arrangements happen over time.</p>
<p>That is what Boltzmann captured. Temperature increases randomness by letting the system explore more configurations instead of staying stuck in one.</p>
<h2>The same formula inside AI models</h2>
<p>When your model tries to predict the next word, it assigns a score, called a logit, to every possible word. Then it converts those scores into probabilities with the softmax function:</p>
<span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mi>i</mi></msub><mo>=</mo><mfrac><msup><mi>e</mi><mrow><msub><mtext>logit</mtext><mi>i</mi></msub><mi mathvariant="normal">/</mi><mi>T</mi></mrow></msup><mrow><munder><mo>∑</mo><mi>j</mi></munder><msup><mi>e</mi><mrow><msub><mtext>logit</mtext><mi>j</mi></msub><mi mathvariant="normal">/</mi><mi>T</mi></mrow></msup></mrow></mfrac></mrow><annotation encoding="application/x-tex">P_i = \\frac{e^{\\text{logit}_i / T}}{\\sum_j e^{\\text{logit}_j / T}}</annotation></semantics></math></span>
<p>That is the Boltzmann distribution, written in machine learning notation.</p>
<h2>Temperature sets how wild the model gets</h2>
<p>At low T (say 0.2) the model gets cautious. It always picks the safest word.</p>
<blockquote>
<p><em>&quot;The cat sat on the mat.&quot;</em><br>Predictable and boring.</p>
</blockquote>
<p>At medium T (around 0.8):</p>
<blockquote>
<p><em>&quot;The cat sat on the window ledge, watching the rain.&quot;</em><br>Still makes sense, but more expressive.</p>
</blockquote>
<p>At high T (like 1.5):</p>
<blockquote>
<p><em>&quot;The cat orchestrated a revolution against the vacuum cleaner.&quot;</em><br>Chaotic genius energy.</p>
</blockquote>
<h2>Visualizing the heat</h2>
<p>Say we have these initial logit scores for possible next words: cat (2.8), dog (2.0), bird (1.5), fish (1.0), mouse (0.5), and other (0.0). Here is how different temperatures reshape the probability distribution.</p>
<p><img src="/writing/temperature_comparison.webp" alt="Temperature Comparison"></p>
<!-- *How temperature reshapes probability distribution: Low (T=0.2) creates a sharp spike where "cat" dominates at 73%, Medium (T=0.8) balances things out with "cat" at 38%, and High (T=1.5) flattens everything to near-equal probabilities around 20-25%.* -->

<p>At low temperature (0.2) the model is highly confident. &quot;Cat&quot; dominates with 73.1%. The distribution is sharp and spiky, like a frozen crystal where particles barely move.</p>
<p>At medium temperature (0.8) things are more balanced. &quot;Cat&quot; drops to 37.8%, &quot;dog&quot; rises to 27.8%, and several options get reasonable consideration. It&#39;s like a warm cup of tea, with gentle movement that is still structured.</p>
<p>At high temperature (1.5) the distribution is nearly flat. &quot;Cat&quot; is only 24.5%, barely ahead of &quot;dog&quot; at 20.2%. The model is willing to take creative risks. This is the boiling chaos end.</p>
<p><img src="/writing/temperature_curve.webp" alt="Temperature Evolution"></p>
<!-- *Continuous evolution of probabilities as temperature increases: watch how the dominant option loses its advantage and all curves converge toward equality.* -->

<p>This curve shows the transition is continuous. As temperature rises from 0.1 to 2.0, the top choice gradually loses its lead while the underdogs gain ground.</p>
<p><img src="/writing/temperature_entropy.webp" alt="Temperature Entropy"></p>
<!-- *Entropy (randomness) increases with temperature: from frozen crystal (0.2) to balanced equilibrium (1.0) to boiling chaos (2.0).* -->

<p>The entropy curve puts a number on it. Randomness increases with temperature. Low temperature means low entropy, so the system is predictable. High temperature means high entropy, so anything can happen.</p>
<p>Atoms behave the same way. Cold atoms are neatly aligned and barely move. Hot atoms have high energy and go everywhere.</p>
<table>
<thead>
<tr>
<th>Temperature</th>
<th>Behavior</th>
<th>Analogy</th>
</tr>
</thead>
<tbody><tr>
<td>0.2</td>
<td>Deterministic</td>
<td>A frozen crystal</td>
</tr>
<tr>
<td>1.0</td>
<td>Balanced</td>
<td>Warm cup of tea</td>
</tr>
<tr>
<td>2.0</td>
<td>Random</td>
<td>Boiling chaos</td>
</tr>
</tbody></table>
<h2>The universe loves balance (and so does AI)</h2>
<p>At low temperature the system, or the model, seeks equilibrium. It picks what&#39;s most likely, just like atoms resting in their lowest-energy state.</p>
<p>So every time you move the temperature knob, you are applying Boltzmann&#39;s law. It is the same law that explains why stars burn and why ice melts. Now it also explains why your model sometimes says &quot;quantum kittens are revolutionizing linguistics&quot;.</p>
<h2>Closing thought</h2>
<p>Next time you see &quot;temperature = 0.7&quot; in a prompt or config file, remember where it comes from. We have been using the math of molecules to make machines dream. I find that kind of beautiful.</p>
<h2>References</h2>
<ul>
<li>Boltzmann, L. (1872). <em>Further Studies on the Thermal Equilibrium of Gas Molecules</em></li>
<li>Goodfellow, I., Bengio, Y., &amp; Courville, A. (2016). <em>Deep Learning</em>. MIT Press</li>
<li>Alammar, J. <a href="https://jalammar.github.io/softmax/"><em>The Illustrated Softmax</em></a></li>
<li>Olah, C. <em>Neural Networks, Softmax, and Temperature</em></li>
</ul>
`;export{e as default};
