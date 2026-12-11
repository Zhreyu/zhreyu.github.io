const e=`<p>Two things happened in May.</p>
<p>On May 11, OpenAI <a href="https://openai.com/index/openai-launches-the-deployment-company/">launched the OpenAI Deployment Company</a>, a separate unit it controls, with around $4 billion behind it. The same day it agreed to buy Tomoro, an applied AI consultancy with about 150 forward-deployed engineers.</p>
<p>Nine days later, a new firm backed by Anthropic, Blackstone and Hellman &amp; Friedman <a href="https://www.fractional.ai/press-releases/the-ai-native-enterprise-services-firm-announces-acquisition-of-fractional-ai">announced it was acquiring Fractional AI</a>, an engineering shop that builds AI systems for companies. The press release calls the new firm an &quot;AI-native enterprise services firm&quot;.</p>
<p>The two labs that make the best models in the world both decided, in the same month, that they need people who go into a company and make the thing work. I think that says a lot about where the value sits.</p>
<h2>The model is not the product</h2>
<p>If you sell a model, you sell capability. The customer still has to turn that capability into finished work: connect it to their systems, teach it their rules, handle the cases where it is wrong, and get someone to trust it.</p>
<p>Most companies cannot do that themselves. They do not have the engineers, and the engineers they have are busy. So the model sits behind a chat window, people use it to rewrite emails, and the big promised change does not arrive.</p>
<p>The labs can see this in their own numbers. API revenue grows when a customer ships something real. Customers ship something real when someone competent does the deployment. So the deployment is the bottleneck, and whoever owns the bottleneck owns the relationship.</p>
<h2>Why buy instead of partner</h2>
<p>Labs already had partner programs. Consultancies would resell the model and do the integration. I can see three reasons that stopped being enough.</p>
<p>The first is quality. A bad deployment makes the model look bad. If the lab&#39;s name is on the outcome, the lab wants its own people doing the work.</p>
<p>The second is feedback. The people doing deployments learn exactly where models fail in real businesses. That is the most valuable product research a lab can get, and a partner has no reason to hand it over.</p>
<p>The third is speed. Good applied AI teams are rare and take years to build. Buying 150 engineers who already know how to do this is faster than hiring them one at a time.</p>
<p>There is also a plainer reading. Reporting on the Fractional deal says it ended that firm&#39;s partnership with OpenAI. Deployment talent is now something the labs compete over directly.</p>
<h2>This is the Palantir playbook</h2>
<p>None of this is new. Palantir has sent engineers to sit inside customers for two decades. The forward-deployed engineer exists because enterprise software only works when someone adapts it to the mess that is already there.</p>
<p>What changed is what those engineers can now leave behind. It used to be dashboards and pipelines. Now it can be an agent that does a job: reads the document, makes the call, files the form, follows up.</p>
<p>That is the step from services to what people are calling AI-native services.</p>
<h2>What makes a service AI-native</h2>
<p>An AI-native service, AIN for short, sells finished work instead of a tool. I use three tests.</p>
<ol>
<li>The unit sold is a finished job, like a reconciled invoice, a booked appointment or a filed claim. A login does not count.</li>
<li>Agents are the default worker and people are the exception path. If a human touches every job, it is a regular service business with better tooling.</li>
<li>It was designed that way from day one. Bolting a model onto an old workflow gives you the old workflow, slightly faster.</li>
</ol>
<table>
<thead>
<tr>
<th></th>
<th>SaaS</th>
<th>Traditional service</th>
<th>AI-native service</th>
</tr>
</thead>
<tbody><tr>
<td>Customer buys</td>
<td>Access to a tool</td>
<td>People&#39;s time</td>
<td>A finished outcome</td>
</tr>
<tr>
<td>Who does the work</td>
<td>The customer</td>
<td>The vendor&#39;s staff</td>
<td>Agents, with people on exceptions</td>
</tr>
<tr>
<td>Cost grows with</td>
<td>Seats</td>
<td>Headcount</td>
<td>Compute and exceptions</td>
</tr>
<tr>
<td>Hard part</td>
<td>Adoption</td>
<td>Hiring</td>
<td>Reliability</td>
</tr>
</tbody></table>
<p>The lab-owned firms are not fully this yet. They are consultancies that deploy models. But look at where the incentive points: a deployment team that gets paid per project wants more projects, and one that owns the outcome wants the work to run without them. The second one ends up building agents.</p>
<h2>Why the hard part is engineering</h2>
<p>A demo agent has to work once. An agent that does the work has to work on a Tuesday when the portal is down and the PDF is a photo of a fax.</p>
<p>That takes ordinary, unglamorous systems work. Jobs last days, so state has to survive crashes. Networks fail halfway, so every action has to be safe to retry. Most of a job is waiting on someone, so waiting has to be a real state instead of a timeout. People have to approve things, so the handoff to a person has to be fast and carry its evidence. Every failure should become a test.</p>
<p>None of that is model research, which is why the labs went shopping for engineers instead of more researchers.</p>
<h2>What I take from it</h2>
<p>The companies with the best models just told everyone that the model is not enough. The scarce thing is the ability to make work actually finish inside a real business.</p>
<p>If that is right, the interesting engineering for the next few years is in everything around the model. That is where I want to be working.</p>
`;export{e as default};
