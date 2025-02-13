---
title: Developing a Site Strategy Before Developing
description: Before developing any part of your site in code, make sure to develop a winning strategy. 
date: 2025-01-10
tags: ['static_site']
category: static_site
---

I've been in the web development industry for around 12 years by now. I've built many websites and apps 
professionally as well as my fair share of personal/experimental sites and apps. Every time there is a new start, 
it's a chance to question what you did before and try to improve. 

Most of the time, I end up starting at the framework level and looking at what's new. Framework authors are always 
competing with each other, and if we're serious, it's usually companies competing with each other. Behind most large 
open source frameworks are large closed off corporations. The irony is apparent to me, but you have to take a few 
steps back to see this if you are standing to close to the fire. 

All you need to do is look at the confused ["Fair Source" movement](https://fair.io/) to see what I'm talking about 
here. 

> Delayed Open Source Publication (DOSP) is the practice of distributing or publicly deploying software under a 
> proprietary license at first, then subsequently and in a planned fashion publishing that software’s source code under 
> an Open Source license.

If you've got a furrowed brow and puckered face, I don't blame you. What the hell does this even mean to an average 
developer? I mean, if you don't want to share your code, then don't. Why create another layer of complexity on top 
of something as simple as open source code? I know, because you like complexity...but that is another story and I am 
digressing.

## Wrong Abstraction Level 

The point I'm making is that people are looking towards the wrong abstraction level when we create new things. We 
generally always take a higher level look, like Fair Source or a new framework, and we completely ignore the lower 
level platforms we have to target and use. 

I'm just starting to re-orient myself now, but a concrete example might be asking someone if they've started 
[experimenting with View Transitions](https://frontendmasters.com/blog/bone-up-html-2025/#multi-page-view-transitions)
yet instead of asking them "Could 2025 be TanStack Start's year?" Maybe it could be, but I'd rather know about the 
changes that TanStack or any other frontend framework will have to abide by to target the web platform. 

Why do we do this?

I think we target the wrong abstraction levels for several reasons:

1. We follow what worked in the past and are too weary to try and convince others.
2. DevRel meddling via corporations. 
3. Lowering the abstraction level is seen as "stupid".

And three reasons is good enough for me so I'll stop there and try to explain what I mean in more detail.

## Follow what worked in the past

There's a huge cost to turn your head and move in the opposite direction as the crowd. Most of the time, no brain 
power is used to direct your attention. Newsletters, tweets, meetups, and podcasts all exist at the framework or 
language level usually. 

Since we try and make our work as productive as possible, we automatically think at the framework level. Why go 
deeper when some FOSS framework may have solved the issue for us already. Nevermind all the times we curse the 
framework in our daily work when it doesn't do what we need. We easily forget those moments. 

And we also look towards our peers who are not toiling away at lower levels either...well, except for interview time,
when everyone forgets all about frameworks and pretends like developers only use the programming languages standard 
library to code. The level of cognitive dissonance you need to work in web dev astounds me at times. 

## DevRel To The Meddling

I used to want to be a Developer Relations professional at one point until I found out it is simply "marketing for 
developers"; gross! I was blogging and trying to speak at conferences circa 2019 when I quit my job to try in 
earnest to be a great DevRel avocado! (If you get it, you get it...)

Then, I started to feel sick to my stomach. It took me a little while, but I realized my nausea came from trying to 
enter a market where I would have to pimp out some service I was working for rather than actually advocating for the 
common developer...that, and the fact that DevRel jobs are so few and far between made me want to vomit knowing I 
had about 0% chance of getting a job. 

I've seen developers I've respected go into a DevRel role and then start posting about the tech of their new company 
and nothing else. Like, really? You were writing about all sorts of things with honest opinions and now I must use 
your company's service above all? Yes, that's where the money comes from...

And I get it. I would be doing the same thing if I were able to land a DevRel job and survive. Props to the people 
who have not burnt out, and good luck to the others still working. Maybe the person in questioned was doomed anyways,
but I've seen DevRel wreck lives so be careful if you are thinking about doing the job and/or have an opportunity. 

My take is: if you like writing, keep coding and being a developer. Allow writing to condense your erratic thoughts 
and improve your communication. Once a DevRel you will need to write and speak so much, you might start hating it. 
You also are at the whims of your company and anything it might do or say. 

But I digress again...to sum up this section, corporations have a lot to gain keeping you at the framework level 
where they live and eat. They can't monetize the web platform itself so there is little incentive to evangelize 
about the platforms code runs on. Just like how Big Pharma looks to patent drugs vs. use existing, natural 
substances that can't be patented. 

## Don't Be Stupid, Bro!

I think this is the main reason so many devs don't keep track of the platform they work on top of: they think simple 
things are for stupid people. When you get down to the platform level and away from frameworks, you end up 
discussing simpler concepts. The implementations of the concepts might be complex and take years of discussion to 
work out, but generally they are simple to understand conceptually. 

For instance, I like the [utility library htmx](https://htmx.org/docs/) for adding dynamic interaction to websites 
directly in the HTML. I've never actually looked at the source of htmx, but I have scoured their docs site. To 
explain what htmx does, the docs start out with several examples and one of them states:

> Now any element, not just anchors and forms, can issue an HTTP request

While the implementation of that statement took a lot of thought and work to implement, the concept is something 
that even the most junior developer can understand. "Like yeah, why can't every element issue a request? Why did they 
limit that to only certain elements?"

Good questions that made me think more than when working with a big, bloated framework. When you sit in the big 
bloat boat all day, discussing concepts like that make you angry. "Like why are they talking about something so 
simple as adding attributes to HTML elements? Anyone can do that. I have much expertise though, so I best not engage 
in this discussion or else look stupid."

The hiring mentality goes like this...if I'm not impressed with your code, then I won't hire you. I am never impressed 
with simple things. Therefore, I will try to maximize code complexity since I've determined complexity is most 
impressive and simplicity is to be avoided and laughed at. 

## My Guiding Star: Simplicity

Instead of following the crowd, I will try to keep things as simple as possible. I will pay attention to the 
platforms, and I will only follow the frameworks that stay close to the platform as well. 

I'm even going to push this to 11 (potential 11ty pun?) by putting intent into my markup. I've struggled tying 
intent to codebases I've worked on and struggled to keep documentation up-to-date and tied to markup so I've decided 
to do something about it.

In the next post in this series, I will outline how I'm tying intent to all parts of my new site so nothing goes 
unquestioned. Like even the nav bar, why do we need that thing? Okay, maybe the nav bar is too important and 
sanctified to question, but the contact form? Oh that's game on for me! Why do we accept a simple contact form in 
2025 when the web has always been interactive? Is that the best we can do? I don't think so...