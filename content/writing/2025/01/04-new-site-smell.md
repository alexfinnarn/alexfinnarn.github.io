---
title: That New Site Smell
description: Looking for a used site price without the depreciation. 
date: 2025-01-04
tags: ['static_site']
category: static_site
---

Another year, another attempt at a new website! As any enterprising web developer will tell you, the personal 
website is a huge deal. 

It goes like this...you start off not knowing much of anything but wanting to look cool so you reach for some sweet, 
beautifully complex framework you found out about yesterday. 

## npx create HackerNewsArticle

We've got build tools, bundlers, UI frameworks, CI/CD, and edge hosting galore. I would throw in a "how do I get out 
of Vim?" joke here, but you're too young to even get that joke yet. 

For me, I tended to go for a few months at this stage and at least had the prescience to write blog posts while I 
was doing it. Writing as you work is a very smart technique, and I'm glad I got into the habit of doing it early on. 

I'm sure I had some real crazy, far out posts...at one point I quit my job to start "Sabbatical.io", a site where 
enlightend people like myself would flock to in order to take their well deserved sabbatical after many years of 
hard work. For me, that was about three years, lolz!

But mostly I wrote about building my new site. For instance, here is the opening of my first paragraph the last time 
I went about building my own site...also some foreshadowing included. 

> "Getting to Know Hugo"
> While I've heard about Hugo as a great experience for personal blogging, it's taken me awhile to dig
in and find out more. For a long time, I was a medium.com user, and I enjoyed not having to think
about publishing my content.

And then I told you what I learned about Hugo while building my site, usually linking to lower-level tutorials and 
filling in the blanks I didn't get from those articles. I'm never trying to create a tutorial or course, more just 
"the hits" of figuring out whatever I figured out. 

Maybe in other industries these types of posts aren't so interesting, but in the ever changing world of web dev, I 
find the most value out of what I call "cumulative blog posts" instead of what I call "foundational blog posts". I 
grow tired of reading foundational blogs, since I think those go better in a coherent package, but cumulative blog 
posts are where it's at...also reminds me of case law vs. codified law and how in case law you're always citing 
precedence. In my posts, I too try to cite precedence instead of proclaiming authority. 

However, I usually fall down somewhere along the way and I end up with output like this...

![My old site half-finished](04-old-site.png)

As you can see, not so great for the random passerby to see that and think I'm an "expert web developer".

## I'll Just Use Medium.com

As I alluded to previously, I used medium.com at one point to handle my blog post writing. Medium was (and still is) 
an excellent writing platform that was the first tool I used sporting a clean and minimal UI at a time where 
everyone was cramming as many things into dashboards as possible. 

Apparently, I started using Medium at the beginning of 2018 in a probably similar "I must write more" New Year's 
resolution. Let's listen in on my first post shall we...

> "My Foray Into Vim and Modal Bliss"
> I think that every developer worth their salt has at least heard of the ancient and esoteric text editor known as Vim,
> and I also think that every developer who lives a normal life has tried and failed at groking Vim, oftentimes while 
> staring into a deep dark modal abyss.

Back to Vim jokes, gotcha! Funny how Vim pops up like that over the years of my writing, and I'm sure I at least 
told people how to exit Vim in that great post. 

From 2018 until early 2025, I've written 40 Medium articles and enjoyed it mostly. Things like inserting images, 
creating front matter, and distributing my content were far easier with Medium. I guess by that point I had created 
enough blog content to know I liked writing and wanted to see how far I could go with it. 

My most viewed posts related to JavaScript content and were featured in some developer-focused publications that 
helped increase distribution. All I had to do was check a box and wait for any offer to come in from someone 
publishing a dev-related periodical. At points, I could choose which place to publish, get thousands of views per 
article, and that made me feel pretty good about myself.

I'm not sure why I stopped trying to publish my writing after getting some success on Medium...oh wait, I know. Upon 
looking at the dates, it was the thing that motivates you like no other: I needed a job. I stopped writing as much 
when I really needed to interview, study, and create any kind of hobby project I could. Employers still don't give a 
shit about blogs...and really, let's face it, they don't give a shit about communication period. I always thought my 
communication skills would help me out more in the web dev world, but no help has materialized so far.

But that wasn't the reason I gave my audience though...ha, like anyone was paying attention. But if they were, I was 
heeding the rallying cry of sage web dev prophets circa late 2019.

## Screw That, I Must Own My Own Content

As sites like Medium grew in popularity and as those sites started monetizing different aspects sage internet 
prophets, like the infamous DHH, responded "Own your own content, dammit!" 

Medium had started creating more paywalled content, which isn't a too bad of a thing if you are an author and need 
to pay rent. I only made like $30 total, or something like that, but if I kept at it and could make a few grand a 
month, I might think it a fair trade. 

However, tools like GitHub Pages and Netlify were allowing you to publish your content for free and everyone could 
still read it. You could publish in Markdown and take that wherever you wanted to in case GitHub or Netlify pissed 
you off later. Sure, Medium does offer some export functionality, but shaking your fists at capitalism is fun and so 
I wanted to shake my fist. Everyone loves a good fist shaking and I was due for one after wanting to be in Developer 
Relations and then realizing how shady that industry is...a story for another time, perhaps.

## I'll Kill Two Birds With One App

After a somewhat consistent stint writing on medium.com, I then went through a period of time setting up a 
half-assed Hugo-based site which helped me learn Go. I had a version going using Ruby on Rails, Django, Laravel, and 
I probably started some other ideas as well.

More recently, I even wanted to use Webflow combined with janky dev tie ins in order to add more functionality. I am 
fascinated with Webflow and what platforms like that are doing for no-code site building, but once I saw I needed to 
pay to export any content I was out. I wanted to use Webflow to design my site and then host it statically for free..
.not possible under Webflow's current free plan level.

## Let's Keep It Simple; LFG!!!

So rather than use a hosted, but simple solution or a custom, but complicated solution, I am going with what I think 
is the simplest static site solution for me in 2025: 11ty!

11ty is a spiritual successor to Jekyll written in JS (maybe TS by now) and that has one mission: 

"Eleventy is a **simpler** static site generator"

I put emphasis on "simpler" myself, but that is my goal. I've watched HTML-over-the-wire take off and tend to be a 
very practical person. After spending several iterations working with build tools and the like I desperately want the 
"#NOBUILD" lifestyle. Of course a static site has a build process but I'll accept that stage since it keeps hosting 
my content as free as possible. 

But even with static site builds, you can have a more or less complicated process. For example, the Hugo site I was 
creating pulled in Tailwind CSS and Font Awesome stuff using `npm`. I'm sure there are other parts I'm missing, but 
it wasn't like I was using Hugo in the simplest manner possible.

For this go around, though, I declare I will keep it simple and you will see how in the coming posts. At every step 
of the way, I keep asking myself two questions: "Will I need to maintain this? Is it worth maintaining?"

In my next post, I'll go over some of my initial decisions while building this site in order to keep it simple and 
provide value to the world. LFG!!!