const e=`<p>Kamikaze is a techno collective we are building. We run our own nights, and the first one, OVERRIDE, happened in Trivandrum on 5 September. I design and build the website, <a href="https://www.kamikaze.host">kamikaze.host</a>.</p>
<p>The site has had four designs since March. Each was built around what the collective had at the time.</p>
<h2>Before there was a night</h2>
<p>In March we had a name and no event, which meant no photos. The first site was a terminal. Events were listed but redacted, and the tease was the content because nothing else existed yet.</p>
<p>In June it became a puzzle. The city of the first event sat behind a riddle, and solving it revealed Trivandrum.</p>
<p>By July OVERRIDE had a date and the site turned into a television. The lineup was a CRT you could tune, one artist per channel, with a power button that had its own switch-off sound. Hovering the wordmark turned KAMI into 神.</p>
<p>All three were selling a night that had not happened yet. Withholding was the right move, and I took it as far as it would go.</p>
<h2>What changed in September</h2>
<p>We planned OVERRIDE for 250 people. 500 came.</p>
<p>After that we had what we lacked in March: a room people had been in, and more than a hundred photographs of it. The site now has two jobs. It has to prove the first night happened, and it has to sell the next one.</p>
<p>It is also designed for one visitor. They tapped a link in an Instagram story, so the site opens inside Instagram&#39;s own browser, on a mid-range Android phone, on mobile data. If something breaks there, it does not ship.</p>
<p>Every effect from the earlier versions would now sit between that visitor and the photos. In November I rebuilt the site around the photos and named the redesign Lights off.</p>
<h2>The rules</h2>
<p>The first comment in the stylesheet reads &quot;black room, bone type, one red&quot;.</p>
<p>Black is four blacks. A room has a floor, walls and a lit centre, so the background is a ladder of warm near-blacks. The type is bone, an off-white warmed until it stopped looking clinical. Red is the only accent colour, and on the first screen it marks the date and the sign-up button.</p>
<p>On a 390 by 844 phone, the next date and that button both have to be on the first screen, with no loading screen in front of them. The site is a static export, so no server runs when the page opens. The largest thing on the page must be visible within 2.5 seconds on 4G. The 3D sigil loads after the page and is never part of a phone&#39;s first paint.</p>
<p>Every image is a photograph from our own night. The originals are 12 to 44 MB each, so I export every one by hand at 800 and 2,000 pixels wide and keep each file under 300 KB.</p>
<p>Buttons say what pressing them does, and the attitude goes in the headlines. Anything we have not announced shows as sealed or TBA. Every page has to hold up before we have announced a venue or a lineup.</p>
<h2>One clock</h2>
<p>The room has a tempo, 144 BPM, and the light and the sound both keep it. The date on the home page lifts a red glow on every beat. Only the glow changes and the numerals stay put, so nothing shifts under your thumb.</p>
<p>The sound is off until you turn it on, and the browser does not create an audio context before that. There are no audio files. A kick, a low drone and ventilation noise are synthesized in the browser and sent through one low-pass filter, which I treat as a door. On most pages the door rests at 320 Hz and you hear the party through a wall. On the home page it opens to 1,400 Hz. The toggle reserves the width of its label, so switching it moves nothing else in the header.</p>
<p>Tap the sigil and one photo of the crowd fires across the whole screen behind the page, then fades in about half a second. It fires once per tap, and with reduced motion switched on nothing strobes.</p>
<p>Further down the home page, five lines land one at a time as you scroll: No VIP. No backstage. One soul. One ticket. One room. The last is red, and it sets off a photo behind it.</p>
<h2>What the site leaves out</h2>
<p>There is no boot screen and no glitching text. There will be no merch page until a product has been photographed on a real person. Tickets go through an outside platform and the site only links to it. A shop or an app suits an established brand, and we are on our second event.</p>
<p>Rite 002 has no date yet. Where the date goes the site says TBA in red, the city and venue are sealed, and the button underneath says &quot;Get the venue first&quot;.</p>
`;export{e as default};
