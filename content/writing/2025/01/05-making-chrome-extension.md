---
title: Making A Chrome Extension
description: Try to declutter my life one Chrome extension at a time.
date: 2025-01-05
tags: ['chrome_extension']
category: chrome_extension
---

It's a new year and a time to focus on new beginnings. A lot of people start new year resolutions focusing on diet, 
exercise, or maybe a new hobby. However, a lot of people have simpler resolutions that are more vague but just as 
important. 

One of my continuing resolutions is to de-clutter my life as I come from a long lineage of pack rats. One of my 
ancestors even moved every year just to prevent the clutter from piling up, and with my penchant for moving often, 
I've used the same tactic. I've now lived in the same house for a few years so I'm getting anxious about moving 
against the current of all my stuff piling up in the largest space I've had to live.

And maybe that anxiety has pervaded my digital persona with a mission to de-clutter what I see online. More and more 
sites on the web are turning into aggregators of user-generated content with the sole mission of getting you to 
click or scroll onto more connected content. This leaves our "digital houses", if you will, full of clutter 
preventing us from reaching our full potential and unplugging from the web to do something else.

I've had a few run-ins with OS-level apps like [Self Control](#missing-link) where the app 
blocks all traffic to and from certain domains no matter how you try to access them, but if I'm 
honest, the only application I have trouble with is the web browser. I can focus in a code editor, eReader, and digital 
audio workstation, but the web is terrible for attention control.

Enter browser extensions.

## The Unhooked Extension

The first tool that really helped me see the potential of de-cluttering was the [Unhooked](#missing-link) extension. 
It operates on YouTube to remove parts of the screen that might tempt you to keep watching videos. 

Like most YouTube users, I struggle with looking for the next video to watch after maybe only a few seconds of what 
I'm currently watching. The behavior makes no sense, as you should be focused on the content you came to view, and I 
personally think it leads to users latching onto shorter and shorter videos. Clips can be fine, but IMHO, a whole 
platform of clips is a nightmare. Must be why I never use TikTok.

![Blank YouTube screen due to the Unhooked extension](05-unhooked-youtube.png)

Sometimes I forget the extension is active and I think YouTube is broken to the point of me even checking the 
YouTube status page. It's a bit refreshing to see the crisp, blank screen, but it also shows you how the YouTube app is 
almost entirely based on algorithmic recommendations. 

And if you don't have anything to search for, why are you there? I highly recommend everyone try the Unhooked 
extension at least once to check your habits and see where you stand. You'll probably be surprised, and you will 
likely gain back some time to use for other more productive activities. 

## My Challenge: meetup.com

With the seed of an idea planted by the Unhooked extension, I ended up having the same feeling of scrolling YouTube 
while using [meetup.com](https://meetup.com). I tend to try and cast a very wide net for local event searches, and I 
do not want to rely on Meetup's own recommendation engine just like I don't want to rely on YouTube's 
recommendations. 

So, I tend to use the "in-person" event and "within 25 miles" filters to narrow down events to eligible options I 
might actually be able to attend. However, there remain many events that I know I will never go to but have to 
scroll by each time. It can take me some time to get through a whole week of event listings, and maybe because of 
the time commitment, I stopped looking for events as much as I used to.

As an aside...it also looks like Meetup is facing competition and perhaps there are other event listing sites I 
should be looking into. But for now, I'll keep plugging along with Meetup.

## The De-clutter Function

Upon a quick review of the Meetup website source code, I saw that all I needed to do was:

1. Look for the event listing container and grab all the event listings within it.
2. Loop through each listing. 
3. Check for text in the DOM nodes.
4. Delete the element if text I do not like is found.

A pretty simple set of instructions that I gave to my underpaid but very helpful junior dev, ChatGPT. I find LLMs 
great at these types of tasks that I can certainly do myself but find soul crushing to begin. Rather than stop my 
flow of having fun and creating things, I use these LLM tools to create the prototype and then I modify the code. 

I will show the simple code at the end of this post, but I want to point out one benefit of using an LLM for this task 
over how I would have created the function. 

```js
    // Check if the element matches any regex pattern.
    const matches = matchPatterns.some(pattern => pattern.test(element.textContent));
```

While I did instruct ChatGPT to consider using Regex when it came up with a less elegant solution, I did not know 
about the `.test()` method nor the JS RegEx prototype and its functionality. I probably would have come up with a 
very similar final solution, but I always like learning a thing or two from ChatGPT code when the opportunity presents 
itself.

## How To Test The Code?

I wanted to test my simple script, but I didn't know the best way to do so. There are several options that I considered.

1. TamperMonkey or similar extension - Several extensions let you load a JS script to run on a page, but I thought 
   it would be way overkill to add an extension to test code for an extension I wanted to build. And for what I'm 
   doing, it is so simple that none of these types of extensions has anything to offer me.
2. Overrides - I had no idea what this tab was on the Sources section of DevTools...but now I do. It is for 
   overriding scripts included on the page. It makes sense some people would want to do this, but I am adding new 
   code and do not need to override anything.
3. Content Scripts - This tab on the Sources section seems to be for more comprehensive development, which I might 
   get to in the future. However, for now I do not need this either.
4. **Snippets** - Bingo! This is also a tab on the Sources section in DevTools and it is the simplest option. All 
   you need to do is paste code into a new snippet and then hit run after you save.

With a snippet saved, I hit run and immediately saw what I wanted. Success! Or at least that was until I scrolled 
down the page.

## But What About the Infinite Scroll?

Meetup implements the infamous infinite scroll rather than pagination so the code would only work if I kept clicking 
run on the snippet in DevTools. Not ideal and not something I would ever consider doing for any period of time.

JS has a very simple way of dealing with this...well, it is a dirty way. I could try to listen to an event and run 
the code again...and I might try that later...but for now I am using the quick and dirty `setInterval(declutter, 1000)` 
function to run the code every second. 

By the time I reloaded the script and scrolled down the page, I couldn't even see anything much happening with the 
deleted DOM nodes. Take that VDOM-based solutions, the browser is now fast enough! Meetup probably is animating the 
elements to fade in from the default loading spinners, and I bet that covers up any terrible flicker or jumps. 

But whatever, I am satisfied with my prototype at this point. I can totally use it as-is with a simple weekly routine.

1. Open up my Meetup search link: 
2. Open the Snippets tab in DevTools
3. Click run. 
4. Scroll to my heart's content.
5. Bonus: Monitor the console to see messages from the script so I know what it is deleting.

I have ideas for improvement and really want to make a browser extension I can share, but we've done a lot in this 
post and we'll save any future enhancements for later.

## Time To Package This Up

In the next post in this series, we will go over browser extensions in more detail and how you might get started 
building one from an initial idea and code like we developed in this post.

And here is the code for anyone interested, although the later parts of this series will see the code turned into a 
proper browser extension. I did not try to clean the code up at this point mostly to show you how decent ChatGPT is 
for things like this...although not putting full stops after comments is really bugging me right now, lolz!

```js
// Define an array of regex patterns (including simple strings as regex)
const matchPatterns = [
    /Salsa/i,
    /Contra/i,
    /Buddhism/i,
    // /event series/i,
];

// Function to query, search, and delete matching elements
function queryAndDelete() {
  // Query all div elements with data-recommendationid attribute
  const elements = document.querySelectorAll('div[data-recommendationid]');

  // Loop through the results
  elements.forEach(element => {
    // Check if the element matches any regex pattern
    const matches = matchPatterns.some(pattern => pattern.test(element.textContent));

    if (matches) {
      console.log('Match found and deleting:', element);
      // Remove the top-level parent node
      element.remove();
    }
  });
}

// Run the query and delete every second
const intervalId = setInterval(queryAndDelete, 1000);

// Optional: Stop after some time (e.g., 30 seconds)
// setTimeout(() => {
//   clearInterval(intervalId);
//   console.log('Stopped querying the page.');
// }, 30000); // Stops after 30 seconds
```

