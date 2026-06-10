# Mini DOM Projects

A curated collection of Vanilla JavaScript DOM projects focused on frontend fundamentals, interaction design, browser events, UI state, and animation patterns.

This repository is built to show a practical learning journey through the DOM: selecting elements, rendering UI from data, handling events, updating styles, managing simple state without frameworks, and understanding how browser rendering works.

**Key technologies:** HTML5, CSS3, Vanilla JavaScript, DOM APIs, CSS transitions, `setTimeout`, `requestAnimationFrame`, and Lucide icons.

**Learning objective:** build strong frontend fundamentals by implementing real UI interactions directly with browser APIs before relying on frameworks.

**Who this repository is for:** frontend learners, JavaScript developers strengthening DOM skills, and interview candidates who want practical examples of event-driven UI engineering.

## 🌐 Live Demo

🔗 **View Project Live:**
https://anish-chand-001.github.io/DOM-Mini-Projects/

Explore all interactive DOM projects directly in your browser without any setup.


## Repository Highlights

| Area | Summary |
|---|---|
| Total projects | 5 mini projects plus a main project navigation page |
| Technologies used | HTML, CSS, Vanilla JavaScript, DOM APIs, browser events, CSS transitions, Lucide icon CDN |
| Core DOM concepts | DOM selection, dynamic rendering, `innerHTML`, `createElement`, `appendChild`, event handling, event delegation, DOM traversal, data attributes, class manipulation, inline style manipulation |
| JavaScript concepts | Arrays, objects, functions, callbacks, arrow functions, `forEach`, template literals, conditionals, timers, animation loops, event objects, state variables |
| UI/UX concepts | Social-card interactions, like animation, custom cursor, hover image reveal, story overlay, progress indicator, responsive layout primitives |
| Browser APIs | DOM API, Events API, CSSOM style API, Timer API, `requestAnimationFrame`, mouse coordinate APIs |

## Projects Overview

| Project | Description | Difficulty | Concepts Covered |
|---|---|---|---|
| Friendify | Renders user profile cards and lets the user add or remove friends. Inspired by social network friend actions. | Beginner to Intermediate | Dynamic rendering, `createElement`, `appendChild`, event delegation, `closest`, `dataset`, class manipulation, text updates, simple UI state |
| Heart Popup | Shows an Instagram-like heart animation on double click. Inspired by social media like interactions. | Beginner | `dblclick` event, DOM selection, inline style updates, timers, CSS transforms, opacity animation |
| FlowCursor | Replaces the default cursor with a custom cursor that follows the mouse using direct tracking and a lerp animation loop. Inspired by portfolio and creative agency websites. | Intermediate | `mousemove`, `clientX/clientY`, inline style positioning, `requestAnimationFrame`, animation state, performance-aware idle stopping |
| HoverFlow | Reveals an image inside each row when the user hovers over a heading area. Inspired by modern portfolio hover previews. | Beginner to Intermediate | `querySelectorAll`, `forEach`, `mouseenter`, `mouseleave`, scoped querying, inline style updates, CSS transitions |
| Insta Story | Creates a horizontal story list and opens a timed story preview with a progress bar. Inspired by Instagram stories. | Intermediate | Data-driven rendering, `innerHTML`, `data-index`, event delegation, `closest`, `getAttribute`, style manipulation, forced reflow, `setTimeout` |

## Project Structure

```text
dom-mini-projects/
|-- main.html
|-- main.css
|-- Readme.md
|-- Friendify/
|   |-- index1.html
|   |-- style1.css
|   |-- script1.js
|   `-- README.md
|-- Heart-popup/
|   |-- index2.html
|   |-- style2.css
|   |-- script2.js
|   `-- README.md
|-- FlowCursor/
|   |-- index3.html
|   |-- style3.css
|   |-- script3.js
|   `-- README.md
|-- HoverFlow/
|   |-- index4.html
|   |-- style4.css
|   |-- script4.js
|   `-- Readme.md
`-- Insta-story/
    |-- index5.html
    |-- style5.css
    |-- script5.js
    `-- Readme.md
```

## Deep Project Breakdown

## 1. Friendify

### Project Goal

Friendify solves a common social UI problem: render a list of user cards from data and let the user toggle relationship state through a button.

The implementation behaves like a simplified friend request system. The UI is generated from `usersData`, and the friend state is reflected through button text, status text, and CSS classes.

### Features

- Renders multiple user cards from a JavaScript array
- Displays user image, name, status, and action button
- Uses one parent click listener for all friend buttons
- Toggles between `Add Friend` and `Remove Friend`
- Updates status text from `Stranger` to `Friend Added`
- Changes button and status styling through class updates

### DOM Concepts Used

#### DOM Selection

Used in `Friendify/script1.js`, line 11:

```js
const container = document.getElementById("friends-container");
```

The project selects the single root container where all user cards will be rendered. `getElementById` is appropriate here because `#friends-container` is a unique mounting point in `Friendify/index1.html`.

#### Dynamic Rendering

Used in `Friendify/script1.js`, lines 14-34.

The `renderUsers()` function clears the container, loops through `usersData`, creates a card with `document.createElement("div")`, fills it with template-based HTML, and appends it to the DOM.

```js
const card = document.createElement("div");
card.className = "user-card";
container.appendChild(card);
```

This pattern is useful because the UI is driven by data. Adding another object to `usersData` creates another card without changing the HTML file.

#### `innerHTML`

Used in `Friendify/script1.js`, lines 15 and 25-30.

`container.innerHTML = ""` resets the rendered output before rebuilding the cards. `card.innerHTML = ...` creates the internal card markup. This is concise for a small demo, but in larger apps, repeated `innerHTML` usage should be handled carefully because it reparses markup and can remove existing event listeners inside the replaced subtree.

#### Data Attributes

Used in `Friendify/script1.js`, line 23:

```js
card.dataset.userId = user.id;
```

The card stores the user ID in the DOM. This is useful when UI elements need a stable connection back to data. In the current implementation, the value is stored but not yet used for lookup. A future version could use it to update the correct object in `usersData`.

#### Event Delegation

Used in `Friendify/script1.js`, lines 36-59.

Instead of attaching a click listener to every button, the project attaches one listener to the parent container:

```js
container.addEventListener("click", (event) => {
  if (event.target.classList.contains("btn-toggle-friend")) {
    ...
  }
});
```

This works because click events bubble from the button to the container. It is efficient for dynamic content because newly rendered buttons are automatically handled by the parent listener.

#### Event Bubbling

The button click starts at `.btn-toggle-friend` and bubbles up to `#friends-container`. The project handles this by checking `event.target.classList.contains("btn-toggle-friend")` before running friend-toggle logic.

#### DOM Traversing

Used in `Friendify/script1.js`, lines 41-42:

```js
const card = button.closest(".user-card");
const statusText = card.querySelector(".status");
```

`closest()` finds the parent card that contains the clicked button. Then `querySelector()` searches only inside that card. This keeps the update scoped so clicking one user's button does not update another user's status.

#### Text Manipulation

Used in `Friendify/script1.js`, lines 45-56.

The project reads `button.textContent` to decide the current state and writes new values into the button and status paragraph. This is a simple UI state technique, though a larger app should store state in data rather than relying only on button text.

#### Class Manipulation

Used in `Friendify/script1.js`, lines 47, 50, 53, and 56.

The project uses `classList.add`, `classList.remove`, and `classList.replace` to switch between friend and stranger styles. This keeps visual styling in CSS instead of hardcoding colors in JavaScript.

### Performance Notes

Friendify uses event delegation, which is a good choice for a dynamic list. It also clears and rebuilds the container during render. That is fine for two cards, but a larger user list would benefit from targeted updates or document fragments.

## 2. Heart Popup

### Project Goal

Heart Popup recreates the common double-tap like animation used in social media apps. It teaches how a user event can trigger a short sequence of visual states.

### Features

- Detects a double click on the image container
- Shows a heart icon in the center of the image
- Scales the icon up and down using CSS transforms
- Fades the heart out through timed opacity changes
- Uses Lucide icons through a CDN script in `Heart-popup/index2.html`

### DOM Concepts Used

#### DOM Selection

Used in `Heart-popup/script2.js`, lines 1-2:

```js
const container = document.querySelector("#container");
const heart = document.querySelector(".lucide-heart");
```

The project selects the clickable container and the generated Lucide heart SVG. The `.lucide-heart` element exists after `lucide.createIcons()` runs in `Heart-popup/index2.html`.

#### Event Handling

Used in `Heart-popup/script2.js`, line 4:

```js
container.addEventListener("dblclick", () => {
```

The `dblclick` event matches the real-world interaction pattern of liking media by double tapping or double clicking.

#### Style Manipulation

Used in `Heart-popup/script2.js`, lines 6-23.

The project directly changes `heart.style.opacity` and `heart.style.transform` to control visibility and scale. CSS in `Heart-popup/style2.css` defines the base positioning, transition, and centered transform behavior.

#### Timing Functions

Used in `Heart-popup/script2.js`, lines 9-23.

Multiple `setTimeout()` calls create a staged animation timeline:

- 200ms: scale down after the initial pop
- 300ms and 400ms: reduce scale and opacity
- 500ms: hide the heart

This demonstrates asynchronous UI behavior and the browser event loop in a visible way.

#### Browser APIs

The project uses the DOM API for selection and the Timer API for the animation sequence. It also depends on the Lucide browser script in `Heart-popup/index2.html`.

### Performance Notes

The animation is lightweight because it changes `transform` and `opacity`, two properties that browsers can usually animate efficiently. The timeouts are simple, but repeated rapid double clicks could stack multiple timers. A production version could clear existing timers before starting a new animation.

## 3. FlowCursor

### Project Goal

FlowCursor replaces the native cursor with a custom circular cursor and demonstrates mouse tracking, animation state, and performance-conscious animation loops.

### Features

- Hides the default cursor
- Tracks mouse position across the window
- Moves a custom `#cursor` element using mouse coordinates
- Uses `requestAnimationFrame` for smooth lerp movement
- Stops the animation loop when the cursor reaches the target position
- Uses `pointer-events: none` in CSS so the custom cursor does not block clicks

### DOM Concepts Used

#### DOM Selection

Used in `FlowCursor/script3.js`, line 45:

```js
const cursor = document.getElementById("cursor");
```

The project selects the custom cursor element from `FlowCursor/index3.html`.

#### Style Manipulation

Used in `FlowCursor/script3.js`, lines 41, 48-49, and 70-71.

The native cursor is hidden with:

```js
document.body.style.cursor = "none";
```

The custom cursor is moved by updating `style.left` and `style.top`.

#### Mouse Events

Used in `FlowCursor/script3.js`, lines 47-50 and 61-65.

The project listens for `mousemove` on `window`, which makes the cursor respond anywhere in the viewport.

#### Mouse Coordinate APIs

Used in `FlowCursor/script3.js`, lines 48-49 and 62-63.

`e.clientX` and `e.clientY` provide mouse coordinates relative to the viewport. These values are converted into pixel positions for the fixed cursor element.

#### Animation Loop

Used in `FlowCursor/script3.js`, lines 58-75.

The variables `mx`, `my`, `cx`, and `cy` represent target mouse position and current cursor position. The `lerp()` function moves the cursor partway toward the target on each animation frame:

```js
cx += (mx - cx) * 0.35;
cy += (my - cy) * 0.35;
```

This creates a smooth trailing effect.

#### `requestAnimationFrame`

Used in `FlowCursor/script3.js`, lines 64 and 72-74.

`requestAnimationFrame()` schedules animation work at the browser's repaint rhythm. The project also stores `rafId` so it does not start unnecessary duplicate loops.

#### Performance Guard

Used in `FlowCursor/script3.js`, lines 72-74.

The loop continues only while the custom cursor is more than `0.3px` away from the target. When the cursor is close enough, `rafId` is set to `null`, stopping the loop while idle. This is an important performance decision because cursor animations can otherwise run forever.

### Performance Notes

The project has two active `mousemove` listeners: one updates the cursor immediately and one drives the lerp target. For a cleaner production version, choose either instant tracking or lerp tracking, not both. The `requestAnimationFrame` stop condition is a strong optimization.

## 4. HoverFlow

### Project Goal

HoverFlow creates an interactive list where hovering over each row reveals an image. It demonstrates scoped DOM selection and mouse-enter/mouse-leave driven style changes.

### Features

- Selects all hover rows
- Adds hover behavior to each `.elem`
- Reveals the row image on mouse enter
- Hides the row image on mouse leave
- Uses CSS transitions for smooth movement and fade
- Keeps each image update scoped to its own row

### DOM Concepts Used

#### DOM Selection

Used in `HoverFlow/script4.js`, line 1:

```js
const elems = document.querySelectorAll(".elem");
```

The project selects all row elements because each row needs its own mouse listeners.

#### Iterating Over NodeLists

Used in `HoverFlow/script4.js`, line 3.

`querySelectorAll()` returns a NodeList. The project uses `forEach()` to attach behavior to every `.elem`.

#### Mouse Events

Used in `HoverFlow/script4.js`, lines 4 and 10.

`mouseenter` reveals the image and `mouseleave` hides it. These events fit the interaction because they run when the pointer enters or leaves the row boundary.

#### Scoped DOM Querying

Used in `HoverFlow/script4.js`, lines 5 and 11:

```js
const img = elem.querySelector("img");
```

The query runs inside the current row, so each hover only affects the image inside that row.

#### Style Manipulation

Used in `HoverFlow/script4.js`, lines 6-7 and 12-13.

JavaScript changes `left` and `opacity`. CSS in `HoverFlow/style4.css` handles the actual animation using `transition: all 0.7s ease`.

### Performance Notes

HoverFlow uses one pair of listeners per row, which is fine for four rows. For a very large list, event delegation with `mouseover` and `mouseout` could reduce listener count, but the current approach is simpler and clear for this scale.

## 5. Insta Story

### Project Goal

Insta Story builds a simplified version of Instagram's story UI: horizontal avatars, click-to-open story preview, timed progress animation, and auto-close behavior.

### Features

- Stores story data in an array
- Dynamically renders story circles
- Uses `data-index` to connect DOM elements to array items
- Uses event delegation on the story list
- Opens a full-card story overlay
- Sets the selected story as a background image
- Animates a progress fill from 0% to 100%
- Automatically hides the story after 3 seconds

### DOM Concepts Used

#### DOM Selection

Used in `Insta-story/script5.js`, lines 31-32 and 55:

```js
var stories = document.querySelector("#stories");
var fullScreen = document.querySelector("#full-screen");
const fill = document.getElementById("progress-fill");
```

The project selects the story list, overlay, and progress fill elements.

#### Data-Driven Rendering

Used in `Insta-story/script5.js`, lines 1-44.

The `arr` array stores display picture and story image paths. `forEach()` loops over the array and builds story markup.

#### Template Literals

Used in `Insta-story/script5.js`, lines 37-41 and 63.

Template literals generate the story HTML and the dynamic `backgroundImage` value.

#### Custom Data Attributes

Used in `Insta-story/script5.js`, line 38:

```js
<div class="story" data-index="${idx}">
```

Each rendered story stores its array index in the DOM. That index is later read when the user clicks a story.

#### `innerHTML`

Used in `Insta-story/script5.js`, line 44:

```js
stories.innerHTML = clutter;
```

The generated story markup is inserted into the page in one operation.

#### Event Delegation

Used in `Insta-story/script5.js`, lines 46-52.

The listener is attached to `#stories`, not to each individual `.story`. This works well because story elements are dynamically generated.

#### DOM Traversing

Used in `Insta-story/script5.js`, line 47:

```js
const target = event.target.closest(".story");
```

`closest()` allows clicks on the nested image to resolve back to the parent `.story` element.

#### Attribute Reading

Used in `Insta-story/script5.js`, line 50:

```js
const idx = target.getAttribute("data-index");
```

The stored `data-index` connects the clicked DOM element to `arr[idx]`.

#### Style Manipulation

Used in `Insta-story/script5.js`, lines 62-72 and 75.

JavaScript controls `display`, `backgroundImage`, `transition`, `width`, and `height` to show the story and animate the progress bar.

#### Forced Reflow

Used in `Insta-story/script5.js`, line 68:

```js
fill.offsetHeight;
```

Reading `offsetHeight` forces the browser to apply the reset state before the progress animation starts. Without this, the browser may batch style changes and skip the visible transition from `0%` to `100%`.

#### Timing Functions

Used in `Insta-story/script5.js`, lines 74-76.

`setTimeout()` hides the story after 3000ms, matching the progress animation duration.

#### Basic Error Handling

Used in `Insta-story/script5.js`, lines 57-60.

The function checks whether `#progress-fill` exists before trying to update it. This prevents a runtime error if the HTML structure changes.

### Performance Notes

The story list is generated once, which is efficient for the current data size. The forced reflow is intentional, but forced layout reads can become expensive if repeated heavily. Here it is acceptable because it happens only when a story opens.

## Main Navigation Page

The root `main.html` works as a project launcher.

### What It Does

- Displays a title and subtitle for the collection
- Shows a grid of links to all five mini projects
- Uses anchor cards to navigate to each project
- Reuses the custom cursor idea from FlowCursor

### DOM and Browser Concepts

- `document.getElementById("cursor")` selects the cursor element
- `window.addEventListener("mousemove", ...)` tracks viewport mouse movement
- `clientX` and `clientY` provide mouse coordinates
- `requestAnimationFrame(lerp)` smooths cursor movement
- Anchor tags connect the landing page to each mini project

## DOM Mastery Matrix

| DOM Concept | Project(s) Using It | Implementation Details |
|---|---|---|
| DOM selection by ID | Friendify, FlowCursor, Insta Story, Main Page | `getElementById()` selects root containers and cursor/progress elements. |
| DOM selection by CSS selector | Heart Popup, HoverFlow, Insta Story | `querySelector()` and `querySelectorAll()` select containers, generated icons, story lists, and rows. |
| Dynamic rendering | Friendify, Insta Story | Friendify creates cards with `createElement()` and `appendChild()`; Insta Story builds story HTML from an array and injects it with `innerHTML`. |
| `innerHTML` updates | Friendify, Insta Story | Friendify clears and fills user cards; Insta Story inserts all story circles. |
| Element creation | Friendify | Uses `document.createElement("div")` for each user card. |
| Appending elements | Friendify | Uses `container.appendChild(card)` after each card is built. |
| Event handling | All projects | Each project uses `addEventListener()` for click, double click, mouse movement, mouse enter, or mouse leave. |
| Event delegation | Friendify, Insta Story | Parent containers handle events from dynamic child elements. |
| Event bubbling | Friendify, Insta Story | Clicks from buttons/stories bubble to parent listeners and are filtered using target checks. |
| Event target inspection | Friendify, Insta Story | Friendify checks `event.target.classList.contains()`; Insta Story uses `event.target.closest()`. |
| DOM traversal with `closest()` | Friendify, Insta Story | Friendify finds the clicked user's card; Insta Story finds the story wrapper when the image is clicked. |
| Scoped querying | Friendify, HoverFlow | `card.querySelector(".status")` and `elem.querySelector("img")` limit updates to the relevant component. |
| Data attributes | Friendify, Insta Story | Friendify stores `dataset.userId`; Insta Story stores and reads `data-index`. |
| Attribute reading | Insta Story | `getAttribute("data-index")` maps the clicked story to the source array. |
| Class manipulation | Friendify | Uses `classList.add`, `remove`, `replace`, and `contains` to drive visual states. |
| Text manipulation | Friendify | Uses `textContent` to update button labels and user status. |
| Inline style manipulation | Heart Popup, FlowCursor, HoverFlow, Insta Story, Main Page | JavaScript updates opacity, transform, left, top, display, transition, width, height, background image, and cursor style. |
| CSS transition triggering | Heart Popup, HoverFlow, Insta Story | JavaScript changes style values that CSS transitions animate. |
| Forced reflow | Insta Story | Reads `offsetHeight` to restart the progress bar animation. |
| Mouse coordinate handling | FlowCursor, Main Page | Uses `clientX` and `clientY` to position the custom cursor. |
| Timer API | Heart Popup, Insta Story | `setTimeout()` sequences heart animation and closes stories after 3 seconds. |
| Animation frame API | FlowCursor, Main Page | `requestAnimationFrame()` creates smooth cursor movement and avoids unnecessary work while idle. |
| External DOM transformation | Heart Popup | Lucide replaces the heart `<i>` marker with an SVG icon before `script2.js` selects `.lucide-heart`. |

## JavaScript Concepts Matrix

| JavaScript Concept | Project(s) | Explanation |
|---|---|---|
| Arrays | Friendify, Insta Story | Store user data and story data. |
| Objects | Friendify, Insta Story | Each user/story is represented as an object with properties. |
| `const` and `let` | Friendify, Heart Popup, FlowCursor, HoverFlow | Used for stable references and mutable animation state. |
| `var` | Insta Story | Used for story data and selected DOM elements. A future cleanup could replace it with `const` and `let`. |
| Functions | Friendify, FlowCursor, Insta Story | `renderUsers()`, `lerp()`, and `startStory()` isolate behavior. |
| Arrow functions | Friendify, Heart Popup, FlowCursor, HoverFlow, Main Page | Used in event callbacks, timers, and iteration callbacks. |
| Function callbacks | All projects | Event listeners, `forEach()`, `setTimeout()`, and `requestAnimationFrame()` all receive callback functions. |
| `forEach()` | Friendify, HoverFlow, Insta Story | Iterates over arrays and NodeLists to render UI or attach listeners. |
| Template literals | Friendify, Insta Story | Build HTML strings and CSS `url(...)` values with embedded variables. |
| Conditionals | Friendify, FlowCursor, Insta Story | Toggle friend state, guard missing elements, and decide whether to continue animation frames. |
| Event objects | Friendify, FlowCursor, Insta Story, Main Page | Used to inspect clicked elements and mouse coordinates. |
| State variables | Friendify, FlowCursor, Insta Story | User status is represented in UI text/classes; cursor positions use `mx`, `my`, `cx`, `cy`; stories use array indexes. |
| Async behavior | Heart Popup, FlowCursor, Insta Story, Main Page | Timers and animation frames schedule work after the current call stack. |
| Timers | Heart Popup, Insta Story | `setTimeout()` controls delayed UI changes. |
| Animation loops | FlowCursor, Main Page | `requestAnimationFrame()` repeatedly updates cursor position until idle. |
| Basic error handling | Insta Story | Checks for missing `#progress-fill` before using it. |
| String comparison | Friendify | Uses button text to decide whether to add or remove a friend. |
| Numeric interpolation | FlowCursor, Main Page | Moves current cursor coordinates toward target coordinates using lerp math. |
| DOM-driven state | Friendify, Insta Story | UI state is read from text, classes, and data attributes rather than a framework store. |

## What I Learned Building These Projects

### DOM Architecture

The projects show how small frontend applications can be organized around clear DOM hooks. Friendify uses `#friends-container` as a render mount. Insta Story uses `#stories`, `#full-screen`, and `#progress-fill` as interaction targets. HoverFlow scopes behavior to each `.elem`, which keeps updates local and predictable.

### Event System

The repository covers direct event binding and delegated event binding. Heart Popup, FlowCursor, and HoverFlow attach direct listeners to the interactive elements. Friendify and Insta Story use event delegation, which is more scalable for dynamic content.

### Rendering Flow

Friendify and Insta Story demonstrate data-to-UI rendering. Data arrays are converted into DOM nodes or HTML strings, then inserted into the document. This is the same mental model used by frontend frameworks, but implemented manually with browser APIs.

### Browser Repaint And Reflow

Insta Story intentionally reads `offsetHeight` to force layout before starting the progress animation. This teaches that browsers batch style changes and that reading layout properties can force the browser to calculate layout immediately.

### Performance Considerations

FlowCursor shows the most performance-aware pattern in the repository. It uses `requestAnimationFrame()` and stops the loop when idle. Friendify uses event delegation to avoid one listener per button. Heart Popup animates `transform` and `opacity`, which are generally better animation targets than layout-heavy properties.

### UI Interaction Patterns

The projects cover several common product patterns: social friend toggles, double-click like animations, custom cursors, hover previews, and story viewers. These are small demos, but they mirror interactions used in real consumer and portfolio interfaces.

### State Management Without Frameworks

State is managed through arrays, text content, CSS classes, data attributes, and local variables. This helps build the foundation for understanding framework state later, because the underlying problem is the same: keep data and UI in sync.

## Repository Learning Path

1. **Heart Popup**  
   Start here because it has a single interaction: double click, update styles, and use timers.

2. **HoverFlow**  
   Move to multiple elements, NodeList iteration, and scoped DOM queries.

3. **Friendify**  
   Learn dynamic rendering, event delegation, data attributes, and UI state toggling.

4. **FlowCursor**  
   Study mouse coordinates, animation state, `requestAnimationFrame`, and performance-aware animation loops.

5. **Insta Story**  
   Finish with the most complete interaction flow: data rendering, delegated clicks, attribute lookup, overlay display, progress animation, forced reflow, and timed auto-close.

## Skills Demonstrated

### DOM Manipulation

- Selecting elements with `getElementById`, `querySelector`, and `querySelectorAll`
- Creating elements with `createElement`
- Injecting markup with `innerHTML`
- Appending elements with `appendChild`
- Reading attributes and data attributes
- Traversing the DOM with `closest`

### Event Handling

- Click and double-click interactions
- Mouse movement tracking
- Mouse enter and mouse leave interactions
- Event delegation
- Event target filtering
- Event bubbling awareness

### Animation

- CSS transform and opacity animation
- CSS transitions triggered from JavaScript
- Timed animation sequences with `setTimeout`
- Smooth animation loops with `requestAnimationFrame`
- Lerp-based cursor movement

### UI Engineering

- Card-based social UI
- Hover preview interactions
- Story overlay pattern
- Progress indicator pattern
- Custom cursor interaction
- Main project navigation grid

### JavaScript Fundamentals

- Arrays and objects
- Looping with `forEach`
- Functions and callbacks
- Arrow functions
- Conditional logic
- Template literals
- DOM-based state handling

### Frontend Problem Solving

- Mapping data to UI
- Keeping updates scoped to the correct component
- Choosing event delegation for dynamic content
- Coordinating JavaScript style changes with CSS transitions
- Avoiding unnecessary animation frames when idle

## What This Repository Demonstrates To Recruiters

This repository demonstrates strong hands-on DOM fundamentals without depending on a frontend framework. It shows that the developer understands how browser interactions actually work: events, bubbling, element selection, rendering, style updates, and animation timing.

It also demonstrates Vanilla JavaScript proficiency through practical UI behavior. The projects are small, but each one maps to a real product interaction: friend actions, likes, hover previews, custom cursors, and story viewers.

From a frontend engineering perspective, the repository shows:

- Ability to build interactive UI from scratch
- Understanding of event-driven architecture
- Awareness of performance tradeoffs in animation
- Comfort with direct DOM APIs
- Ability to structure mini projects with separate HTML, CSS, and JavaScript files
- A learning mindset focused on fundamentals before abstractions

## Future Improvements

### Friendify

- Store friend status in `usersData` instead of relying on button text
- Use `dataset.userId` to update the correct user object
- Add search and filter functionality
- Add keyboard-accessible buttons and focus states
- Persist friend state with `localStorage`
- Fix the card heading markup from `<h2>...</h3>` to matching tags

### Heart Popup

- Clear old timers before starting a new heart animation
- Add touch support for mobile double tap
- Add a like counter
- Toggle a persistent liked state
- Use CSS keyframes instead of multiple timers for cleaner animation control
- Add `aria-label` or accessible status text for the like action

### FlowCursor

- Choose one cursor strategy: instant movement or lerp trail
- Respect users who prefer reduced motion
- Add hover states when the cursor moves over links/buttons
- Hide the custom cursor on touch devices
- Use `transform: translate(...)` instead of `left/top` for smoother compositor-friendly movement

### HoverFlow

- Add keyboard focus support so previews work without a mouse
- Use `transform` instead of `left` for better animation performance
- Add different images and labels per row
- Add responsive behavior for smaller screens
- Consider event delegation if the row list becomes large

### Insta Story

- Add different images for every story
- Place `#progress-fill` inside `#progress-bar` for a cleaner progress structure
- Store the active story index in a variable
- Add next and previous navigation
- Add manual close behavior
- Add pause on hold
- Clear existing story timers when another story is clicked quickly
- Replace `var` with `const` and `let`
- Add keyboard and touch navigation

### Main Page

- Fix encoding artifacts in visible footer/comment text
- Add responsive grid breakpoints
- Add project descriptions back into the cards
- Add focus styles for keyboard navigation
- Reuse FlowCursor logic from a shared script instead of duplicating it inline

## How To Run

Open `dom-mini-projects/main.html` in a browser to view the project launcher.

You can also open each project directly:

```text
dom-mini-projects/Friendify/index1.html
dom-mini-projects/Heart-popup/index2.html
dom-mini-projects/FlowCursor/index3.html
dom-mini-projects/HoverFlow/index4.html
dom-mini-projects/Insta-story/index5.html
```

No build step is required. These projects run directly in the browser.

## Summary

Mini DOM Projects is a practical Vanilla JavaScript portfolio focused on real DOM work. It covers rendering, events, state, animation, browser timing APIs, and UI behavior in small, inspectable projects. The codebase is especially useful for building the fundamentals needed before moving deeper into React, Next.js, or larger frontend architectures.
