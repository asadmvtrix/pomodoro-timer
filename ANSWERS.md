# Answers

**1. How to run:** 
Just double-click the `index.html` file and it will open in Chrome or whatever browser you use. There's nothing you need to install.

**2. Stack & design choices:** 
I just used plain HTML, CSS, and JS because I am still a beginner and I'm not comfortable with big frameworks like React yet. I wanted to keep it simple.
- First visual choice: I made the background change color. Red for focus, green for break. I did this so I can just glance at my screen from far away and know what mode I'm in.
- Second choice: I made the timer text size `70px`. I did this because the time left is the most important thing on the screen, so it should be the biggest thing by far.

**3. Responsive & accessibility:** 
For responsive, I put a `max-width: 380px` on the main box so it looks like a nice card on my laptop. But on a phone screen (under 400px), I removed the shadows and borders so it fits the small screen better.
For accessibility, I made sure to use actual `<button>` tags for Start and Reset. This means you can use your keyboard (Tab and Enter) to click them instead of a mouse. One thing I skipped was making a screen reader read the timer out loud, because reading every single second would drive someone crazy.

**4. AI usage:** 
I used ChatGPT for help with saving the history. 
- What I asked: "How do I clear local storage if it's a new day?"
- What it gave me and what I changed: It gave me code comparing `new Date().getTime()`. But that checks the exact millisecond, so my history kept disappearing right away. I changed it to use `new Date().toLocaleDateString()` instead, because that just checks the actual date (like "5/20/2026").

**5. Honest gap:** 
I realized that using `setInterval` to count down every second isn't perfect. If I leave the tab in the background, the browser slows it down to save memory, and the timer loses a few seconds. If I had another day, I would try to figure out how to fix that by comparing the actual computer clock time instead of just subtracting 1 every second.