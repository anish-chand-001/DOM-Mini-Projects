# Instagram Story Feature

A mini Instagram-style story viewer built with HTML, CSS, and Vanilla JavaScript.

The project shows a horizontal story list, opens a selected story in a full-card view, animates a progress indicator, and automatically closes the story after 3 seconds.

## Features

- Horizontal scrollable story avatars
- Dynamic story cards generated from JavaScript data
- Click any story avatar to open the full story view
- Full-screen story preview inside the card
- Background image changes based on the clicked story
- Progress animation from 0% to 100%
- Story closes automatically after 3 seconds
- Uses event delegation for cleaner click handling

## Project Files

```text
Insta-story/
|-- index5.html
|-- style5.css
|-- script5.js
|-- img.png
|-- img2.png
`-- Readme.md
```

## How The Project Works

1. Story data is stored in an array inside `script5.js`.
2. JavaScript loops through the array and creates story avatar elements.
3. The generated story elements are inserted into the `#stories` container.
4. A click event listener is added to the parent `#stories` container.
5. When a user clicks a story, JavaScript finds the clicked `.story` element.
6. The selected story index is read from the `data-index` attribute.
7. The matching story image is passed to the `startStory()` function.
8. `#full-screen` becomes visible and its background image is updated.
9. The progress bar is reset, then animated to 100%.
10. After 3 seconds, the story view is hidden again.

## DOM Topics Covered

| DOM Topic | Where It Is Covered | Explanation |
|---|---|---|
| Selecting elements | `script5.js`, lines 31-32 and 55 | `document.querySelector()` selects `#stories` and `#full-screen`. `document.getElementById()` selects `#progress-fill`. |
| Dynamic HTML creation | `script5.js`, lines 34-42 | The `clutter` variable stores HTML strings created from the story array. |
| Looping through data to create UI | `script5.js`, lines 36-42 | `arr.forEach()` loops through each story object and creates a `.story` element. |
| Template literals | `script5.js`, lines 37-41 and 63 | Backtick strings are used to create HTML and set the background image URL. |
| Custom data attributes | `script5.js`, line 38 | `data-index="${idx}"` stores the array index on each story element. |
| Updating the DOM with `innerHTML` | `script5.js`, line 44 | `stories.innerHTML = clutter` inserts all generated story elements into the page. |
| Event listeners | `script5.js`, lines 46-52 | `addEventListener("click", ...)` listens for story clicks. |
| Event object | `script5.js`, line 46 | The `event` parameter gives information about what was clicked. |
| Event delegation | `script5.js`, lines 46-48 | The click listener is added to `#stories`, while `.closest(".story")` finds the actual clicked story. |
| Traversing from target element | `script5.js`, line 47 | `event.target.closest(".story")` checks if the click happened inside a story item. |
| Reading attributes | `script5.js`, line 50 | `getAttribute("data-index")` reads which story was clicked. |
| Calling functions from events | `script5.js`, line 51 | `startStory(arr[idx].story)` runs after a story is clicked. |
| Changing inline styles with JavaScript | `script5.js`, lines 62-63, 65-66, 70-72, and 75 | JavaScript changes `display`, `backgroundImage`, `transition`, `width`, and `height`. |
| Showing and hiding elements | `script5.js`, lines 62 and 75 | `fullScreen.style.display = "block"` shows the story, and `"none"` hides it. |
| CSS background image through DOM | `script5.js`, line 63 | The clicked story image is applied using `fullScreen.style.backgroundImage`. |
| DOM reflow | `script5.js`, line 68 | `fill.offsetHeight` forces the browser to apply the reset before starting the progress animation. |
| Timer functions | `script5.js`, lines 74-76 | `setTimeout()` hides the story after 3000 milliseconds. |
| Basic error handling | `script5.js`, lines 57-60 | The code checks whether `#progress-fill` exists before using it. |
| DOM structure for JavaScript hooks | `index5.html`, lines 13-18 | Elements like `#card`, `#stories`, `#full-screen`, and `#progress-fill` provide hooks for JavaScript and CSS. |
| CSS-controlled visibility | `style5.css`, lines 101-112 | `#full-screen` is hidden by default with `display: none` and shown through JavaScript. |
| Scrollable UI container | `style5.css`, lines 47-65 | `#stories` uses horizontal overflow to create a story bar. |
| CSS transitions controlled by JavaScript | `style5.css`, lines 147-151 and `script5.js`, lines 65-71 | CSS defines the progress fill, while JavaScript resets and starts its transition. |

## Important JavaScript Concepts Used

### Story Data Array

The project starts with an array of objects:

```js
var arr = [
  {
    dp: "./img.png",
    story: "./img2.png",
  },
];
```

Each object contains:

- `dp`: the display picture shown in the story circle
- `story`: the image shown when the story opens

### Dynamic Story Rendering

The story circles are not written manually in HTML. They are created using JavaScript:

```js
arr.forEach(function (elem, idx) {
  clutter += `
    <div class="story" data-index="${idx}">
      <img src="${elem.dp}" />
    </div>
  `;
});

stories.innerHTML = clutter;
```

This makes the project easier to expand because adding a new object to the array automatically creates a new story circle.

### Click Handling

Instead of adding a separate click event to every story, the project uses one event listener on the parent container:

```js
stories.addEventListener("click", function (event) {
  const target = event.target.closest(".story");
  if (!target) return;

  const idx = target.getAttribute("data-index");
  startStory(arr[idx].story);
});
```

This is called event delegation. It is useful when elements are created dynamically.

### Story Opening Logic

The `startStory()` function controls the full story view:

```js
function startStory(imageUrl) {
  const fill = document.getElementById("progress-fill");

  fullScreen.style.display = "block";
  fullScreen.style.backgroundImage = `url(${imageUrl})`;

  fill.style.transition = "none";
  fill.style.width = "0%";

  fill.offsetHeight;

  fill.style.transition = "width 3s linear";
  fill.style.width = "100%";

  setTimeout(() => {
    fullScreen.style.display = "none";
  }, 3000);
}
```

This function:

- Shows the story viewer
- Sets the selected story image
- Resets the progress bar
- Starts the progress animation
- Hides the story after 3 seconds

## CSS Concepts Used

- Flexbox for centering the card and arranging story items
- `overflow-x: auto` for horizontal scrolling stories
- `border-radius: 50%` for circular story avatars
- `object-fit: cover` for clean image cropping
- `position: absolute` and `inset: 0` for the full-screen overlay
- `background-size: cover` and `background-position: center` for story images
- `transition` for hover and progress animation
- `@keyframes` for the story opening animation
- Glassmorphism effect using transparent background, blur, border, and shadow

## How To Run

Open `index5.html` in a browser.

No installation, build step, or external JavaScript library is required. The only external dependency is the font import used in `style5.css`.

