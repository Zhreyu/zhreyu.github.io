const e=`<p>In April 2024 I put an image generator on the internet. It ran a FLUX model I had fine-tuned for Ghibli-style images. Before I shut it down it had transformed more than 6,000 images for people in 44 countries. The repo is retired now, so I went back through the commit history to see where the time had gone.</p>
<p>It did not go where I expected.</p>
<h2>Four days of one file</h2>
<p>The first commit is <code>Create app.py</code> on April 1. The next three days are almost entirely commits called <code>Update app.py</code>. That file is a FastAPI server wrapped around a FLUX pipeline with a style LoRA. Getting it to produce a good image was the fun part.</p>
<p>Then I had a URL that ran a diffusion model on a GPU for anyone who asked.</p>
<h2>April 5</h2>
<p>The commits on April 5 are a different kind of work. Almost none of them touch the model.</p>
<p>That day I deleted the backend files I no longer needed and put a Cloudflare Worker in front of the server as a proxy. The Worker got auth. It got uploads to R2, so the GPU box stopped holding images. It got file size validation, because people will send you anything.</p>
<p>And it got a rate limiter, three times. The first version went in on April 5. The same day I rewrote it around one shared store. The next day I changed what counts as &quot;one user&quot; again and added the User-Agent to the key, because IP alone was not telling people apart well enough.</p>
<p>I rewrote the rate limiter more times than I touched the sampler.</p>
<h2>What I would do first next time</h2>
<p>The order was backwards. I built the expensive thing, exposed it, and only then asked who was allowed to call it and how often.</p>
<p>Next time the proxy comes first. Auth, a size limit and a rate limit are an afternoon of work when nothing is on fire. They are a bad night when the GPU bill is already running.</p>
<p>The other thing is smaller and more embarrassing. The last commit in the repo is from July, months later: &quot;extract hardcoded values to env vars&quot;. The config was in the code the whole time the service was live.</p>
<h2>Why I still think about it</h2>
<p>Nothing here is hard. A proxy, a bucket and a counter are not research. But they were most of the work, and they decided whether the thing stayed up.</p>
<p>I have seen the same split on every model-backed project since. The model is a day or a week. The part where strangers use it is the rest.</p>
`;export{e as default};
