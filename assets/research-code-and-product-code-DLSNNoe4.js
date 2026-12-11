const e=`<p>In the summer of 2024 I was adapting EEG models in a computational neuroscience lab. Since December I have been one of four engineers building a headless CMS from the first commit. Both jobs are mostly Python or TypeScript in an editor. They do not feel like the same job.</p>
<p>The difference I keep coming back to is who is on the other end.</p>
<h2>In research, the reader is a metric</h2>
<p>A training run does not care how it gets to the end. One of my scripts in the lab had a continue-on-error pattern: if a sample came in with the wrong shape, log it, skip it, keep going. That was the right call. A run that dies at hour nine because of one bad recording teaches you nothing.</p>
<p>What you cannot be sloppy about is the number. The clinical datasets were imbalanced, so plain accuracy flattered every model. Balanced accuracy and ROC-AUC were the numbers worth reporting.</p>
<p>The bugs were quiet too. Evaluation kept stalling and the GPU metrics looked fine. It was the data loader&#39;s worker count, a known PyTorch issue that is hard to see unless you profile for it. Nothing crashed. It just took longer and nobody complained, because nobody was waiting except me.</p>
<h2>In product, the reader is a person</h2>
<p>Skipping a bad input is not an option when the input is somebody&#39;s document. The CMS auto-saves, and early on two saves could race. In a lab that is a flaky sample. In a product that is a person losing a paragraph. The fix was optimistic locking and a regression test, and I would not ship auto-save without both again.</p>
<p>I also built a small scripting language for the CMS so non-engineers could wire content together. What I learned is that the error messages are the product, more than the parser is. People read errors far more often than they write a correct expression the first time, so the error text is most of what they experience.</p>
<p>And product bugs come in classes. Our pages were slow because route resolution hit the database again and again in one render. I could have fixed queries one at a time forever. Deduplicating requests at the architecture level fixed all of them and made docs pages 4x faster.</p>
<h2>What carries over</h2>
<p>Some habits moved with me.</p>
<p>Profile before guessing. The stalled evaluation and the slow pages were both invisible until I measured the right thing.</p>
<p>Do not hardcode what will change. In the lab I hardcoded a sampling rate and paid for it when the recordings got longer. In the CMS the routing schema touched every feature built after it, so getting it right early saved migrations later.</p>
<p>Accept uncertainty where it is honest. In a face clustering project I let the algorithm mark outliers as unknown. Downstream code handles &quot;unknown&quot; much better than a confident wrong answer. That holds in a product too.</p>
<h2>Which one I like more</h2>
<p>I do not have a clean answer. Research lets you chase one question until it gives up. Product gives you a person who notices when you get it wrong, and I find that harder to ignore.</p>
<p>Right now I want the person.</p>
`;export{e as default};
