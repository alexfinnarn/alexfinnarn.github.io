---
title: Choosing My Static Site Tool
description: Pick the most efficient way to start without getting bogged down in detail.
date: 2025-01-07
tags: ['static_site']
category: static_site
---

Once I was convinced that [I couldn't do what I wanted for free using no-code tools](04-new-site-smell.md)...or 
rather that doing what I want and making the site reliable could grow costly...I started looking at static site 
generators again. I knew GitHub Pages could run any generator with a custom build script, and I had experience using
several static site generators, SSGs, over the years. 

I also considered a traditional web server so I could handle requests if needed, but I couldn't come up with many 
reasons to pay for an occasional request over mainly static content. I also want to explore "serverless" in earnest 
for the first time. I've certainly looked into functions-as-a-service, FaaS, but I never could find a use case at 
work and loved sticking to my big beautiful monolithic codebase where I never had to trace an error through a series 
of network hops.

Now, I will look to the "edge" if I need to, but I will stick to a SSG and JS interaction for bulk of my 
site's features.

## Checking for "JAMStack" Popularity

I'm not sure if the term JAMStack is kosher in 2025 nor how they spell it these days, but there is a decently known 
website by that name where you can check for popular SSGs listed by GitHub stars by default: https://jamstack.org/generators/

As an aside, now that I am into creating simple browser extensions, I almost want to create one to list these 
frameworks by more insightful metrics. GitHub stars can be totally deceiving as they don't tell you any history of 
when the stars started shining. 

For instance, you can see that Gatsby is ahead of Astro on the JAMStack list of SSGs, which should make you think 
Gatsby is more popular than Astro. "Popular" is a tricky term to define, but if we instead look at [npm package 
download trends](https://npmtrends.com/astro-vs-gatsby), a different picture emerges. We can see Astro recently 
passing Gatsby for weekly downloads. Therefore, I would call Astro more popular in 2025 than Gatsby, but that's just 
my opinion. 

Maybe I am only saying this since my choice of 11ty is 17th on the JAMStack SSG list. And no, if you check 11ty's 
npm trends, you won't find it anywhere close to the top SSGs listed, but at least the trend is positive over a 
five-year timeline.

## Why I Chose 11ty

I'll admit I chose 11ty because it came up during the last web development job I had. We were working with a 
Jekyll-based static site as contractors using a client-based hosting platform with limited framework support. Sure, 
there were options to run your whole web server, but the site really didn't need that and it made the most sense to 
keep it static. 

Upon meeting with the client's platform team on a friendly and helpful office hours session, they informed us that 
11ty was their recommendation going forward for new static sites on their hosting platform. 11ty aimed to be very 
simple and a clear alternative targeting Jekyll users. 

I'm too new to working with SSGs daily to know the pain points of Jekyll and why 11ty was developed as an 
alternative, but I do get a sense that Jekyll is old enough that most devs have tossed it into the garbage bin 
without much thought. I'm not going to trash Jekyll, but I'm also not going to defend Jekyll against this tide of peer 
pressured opinions.

> Eleventy is a simpler static site generator.

I also loved the positioning as a **simple** SSG. After years of fidgeting with complex build tools and 
ever-churning framework updates, I hope that 11ty will keep it simple for me and only add features that are pratical 
and make sense. Other than Hugo, 11ty seemed the most focused on simplicity and being JS-based is a plus for me.

## 11ty Starting Bonus

One great thing about 11ty is [the starter blog kit they give you](https://github.com/11ty/eleventy-base-blog). It 
has a fully functional blog site complete with a sitemap, RSS feed, and help with navigation. I got very far by 
reading the config file and installing several plugins listed in there. 

I got my nunjucks ready for template warfare...since that was the templating language used in the starter blog...and 
began to copy over some of the templates used. It's been a while since I've stripped down the website/app I'm 
working on so I had to check basic things like if `<!doctype html>`, "skip links", and various `<meta>` tags are 
still needed these days. They are, and the base blog gets it right, as far as I can tell.

I've since come to find out that [11ty Bundle](https://11tybundle.dev/) is a great place to go to look for starters 
and articles on 11ty. "Bundle is life!!!" Sorry, after watching a decent amount of football, I couldn't resist 
throwing State Farm commercial jargon in anytime I see the word "bundle" being used.

## Customizing 11ty

After meddling a bit with my templates and adding header/footer partials (that I might take out later...plot twist), 
I had a working, plain-looking site that I needed to style. I also needed to fill out the navigation and footer 
sections, plan what was going to live on my site, and write some darn content. 

So...I pretty much had everything left to do. In my next post in the "building a static site" series, I'll go over 
the philosophy I'm using to build out all those other parts of my site. Rather than adding things without any 
critical thinking support, I want to make sure everything I do has thoughtful backing instead of simply following a 
pattern.