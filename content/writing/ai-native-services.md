---
title: Why the AI labs are buying service companies
date: 2026-06-02
description: OpenAI and Anthropic both moved into services in the same month. What that says about where the value in AI sits, and what an AI-native service (AIN) actually is.
---

Two things happened in May.

On May 11, OpenAI [launched the OpenAI Deployment Company](https://openai.com/index/openai-launches-the-deployment-company/), a separate unit it controls, with around $4 billion behind it. The same day it agreed to buy Tomoro, an applied AI consultancy with about 150 forward-deployed engineers.

Nine days later, a new firm backed by Anthropic, Blackstone and Hellman & Friedman [announced it was acquiring Fractional AI](https://www.fractional.ai/press-releases/the-ai-native-enterprise-services-firm-announces-acquisition-of-fractional-ai), an engineering shop that builds AI systems for companies. The press release calls the new firm an "AI-native enterprise services firm".

The two labs that make the best models in the world both decided, in the same month, that they need people who go into a company and make the thing work. I think that says a lot about where the value sits.

## The model is not the product

If you sell a model, you sell capability. The customer still has to turn that capability into finished work: connect it to their systems, teach it their rules, handle the cases where it is wrong, and get someone to trust it.

Most companies cannot do that themselves. They do not have the engineers, and the engineers they have are busy. So the model sits behind a chat window, people use it to rewrite emails, and the big promised change does not arrive.

The labs can see this in their own numbers. API revenue grows when a customer ships something real. Customers ship something real when someone competent does the deployment. So the deployment is the bottleneck, and whoever owns the bottleneck owns the relationship.

## Why buy instead of partner

Labs already had partner programs. Consultancies would resell the model and do the integration. I can see three reasons that stopped being enough.

The first is quality. A bad deployment makes the model look bad. If the lab's name is on the outcome, the lab wants its own people doing the work.

The second is feedback. The people doing deployments learn exactly where models fail in real businesses. That is the most valuable product research a lab can get, and a partner has no reason to hand it over.

The third is speed. Good applied AI teams are rare and take years to build. Buying 150 engineers who already know how to do this is faster than hiring them one at a time.

There is also a plainer reading. Reporting on the Fractional deal says it ended that firm's partnership with OpenAI. Deployment talent is now something the labs compete over directly.

## This is the Palantir playbook

None of this is new. Palantir has sent engineers to sit inside customers for two decades. The forward-deployed engineer exists because enterprise software only works when someone adapts it to the mess that is already there.

What changed is what those engineers can now leave behind. It used to be dashboards and pipelines. Now it can be an agent that does a job: reads the document, makes the call, files the form, follows up.

That is the step from services to what people are calling AI-native services.

## What makes a service AI-native

An AI-native service, AIN for short, sells finished work instead of a tool. I use three tests.

1. The unit sold is a finished job, like a reconciled invoice, a booked appointment or a filed claim. A login does not count.
2. Agents are the default worker and people are the exception path. If a human touches every job, it is a regular service business with better tooling.
3. It was designed that way from day one. Bolting a model onto an old workflow gives you the old workflow, slightly faster.

| | SaaS | Traditional service | AI-native service |
|---|---|---|---|
| Customer buys | Access to a tool | People's time | A finished outcome |
| Who does the work | The customer | The vendor's staff | Agents, with people on exceptions |
| Cost grows with | Seats | Headcount | Compute and exceptions |
| Hard part | Adoption | Hiring | Reliability |

The lab-owned firms are not fully this yet. They are consultancies that deploy models. But look at where the incentive points: a deployment team that gets paid per project wants more projects, and one that owns the outcome wants the work to run without them. The second one ends up building agents.

## Why the hard part is engineering

A demo agent has to work once. An agent that does the work has to work on a Tuesday when the portal is down and the PDF is a photo of a fax.

That takes ordinary, unglamorous systems work. Jobs last days, so state has to survive crashes. Networks fail halfway, so every action has to be safe to retry. Most of a job is waiting on someone, so waiting has to be a real state instead of a timeout. People have to approve things, so the handoff to a person has to be fast and carry its evidence. Every failure should become a test.

None of that is model research, which is why the labs went shopping for engineers instead of more researchers.

## What I take from it

The companies with the best models just told everyone that the model is not enough. The scarce thing is the ability to make work actually finish inside a real business.

If that is right, the interesting engineering for the next few years is in everything around the model. That is where I want to be working.
