---
title: Black room, bone type, one red
date: 2026-12-06
description: Kamikaze is a techno collective we are building. Its website runs on four blacks, one red and a clock set to 144 BPM.
oldUrl: /writing/i-rebuilt-one-site-four-times/
---

Kamikaze is a techno collective we are building. We run our own nights, and the first one, OVERRIDE, happened in Trivandrum on 5 September. I design and build the website, [kamikaze.host](https://www.kamikaze.host).

The site has had four designs since March. Each was built around what the collective had at the time.

## Before there was a night

In March we had a name and no event, which meant no photos. The first site was a terminal. Events were listed but redacted, and the tease was the content because nothing else existed yet.

In June it became a puzzle. The city of the first event sat behind a riddle, and solving it revealed Trivandrum.

By July OVERRIDE had a date and the site turned into a television. The lineup was a CRT you could tune, one artist per channel, with a power button that had its own switch-off sound. Hovering the wordmark turned KAMI into 神.

All three were selling a night that had not happened yet. Withholding was the right move, and I took it as far as it would go.

## What changed in September

We planned OVERRIDE for 250 people. 500 came.

After that we had what we lacked in March: a room people had been in, and more than a hundred photographs of it. The site now has two jobs. It has to prove the first night happened, and it has to sell the next one.

It is also designed for one visitor. They tapped a link in an Instagram story, so the site opens inside Instagram's own browser, on a mid-range Android phone, on mobile data. If something breaks there, it does not ship.

Every effect from the earlier versions would now sit between that visitor and the photos. In November I rebuilt the site around the photos and named the redesign Lights off.

## The rules

The first comment in the stylesheet reads "black room, bone type, one red".

Black is four blacks. A room has a floor, walls and a lit centre, so the background is a ladder of warm near-blacks. The type is bone, an off-white warmed until it stopped looking clinical. Red is the only accent colour, and on the first screen it marks the date and the sign-up button.

On a 390 by 844 phone, the next date and that button both have to be on the first screen, with no loading screen in front of them. The site is a static export, so no server runs when the page opens. The largest thing on the page must be visible within 2.5 seconds on 4G. The 3D sigil loads after the page and is never part of a phone's first paint.

Every image is a photograph from our own night. The originals are 12 to 44 MB each, so I export every one by hand at 800 and 2,000 pixels wide and keep each file under 300 KB.

Buttons say what pressing them does, and the attitude goes in the headlines. Anything we have not announced shows as sealed or TBA. Every page has to hold up before we have announced a venue or a lineup.

## One clock

The room has a tempo, 144 BPM, and the light and the sound both keep it. The date on the home page lifts a red glow on every beat. Only the glow changes and the numerals stay put, so nothing shifts under your thumb.

The sound is off until you turn it on, and the browser does not create an audio context before that. There are no audio files. A kick, a low drone and ventilation noise are synthesized in the browser and sent through one low-pass filter, which I treat as a door. On most pages the door rests at 320 Hz and you hear the party through a wall. On the home page it opens to 1,400 Hz. The toggle reserves the width of its label, so switching it moves nothing else in the header.

Tap the sigil and one photo of the crowd fires across the whole screen behind the page, then fades in about half a second. It fires once per tap, and with reduced motion switched on nothing strobes.

Further down the home page, five lines land one at a time as you scroll: No VIP. No backstage. One soul. One ticket. One room. The last is red, and it sets off a photo behind it.

## What the site leaves out

There is no boot screen and no glitching text. There will be no merch page until a product has been photographed on a real person. Tickets go through an outside platform and the site only links to it. A shop or an app suits an established brand, and we are on our second event.

Rite 002 has no date yet. Where the date goes the site says TBA in red, the city and venue are sealed, and the button underneath says "Get the venue first".
