# 🎯 Custom Cursor with Smooth Trailing Effect

A modern custom cursor implementation built using **Vanilla JavaScript**, focused on understanding real-world **DOM manipulation, event handling, and animation principles**.

---

## 📸 Preview

> A smooth, lag-free custom cursor with natural trailing motion

![FlowCursor Preview](./cursor.png)

---

## 🚀 Features

- 🎯 Custom cursor replaces default system cursor
- 🖱️ Real-time mouse tracking using `mousemove` event
- 🎨 Cursor hiding using `document.body.style.cursor = "none"`
- ✨ Smooth trailing effect using **linear interpolation (lerp)**
- ⚡ Optimized animation using `requestAnimationFrame`
- 🧠 Frame-efficient rendering (auto stops when idle)
- 📍 Pixel-perfect cursor positioning with `clientX` and `clientY`

---

## 🧠 Key Concepts Learned

This project demonstrates practical understanding of:

### 📌 DOM Manipulation
- `document.getElementById()`
- `document.body.style`
- Direct style updates via JavaScript

### 📌 Event Handling
- `window.addEventListener("mousemove")`
- Capturing real-time pointer coordinates

### 📌 Animation & Rendering
- `requestAnimationFrame()` for smooth UI updates
- Frame-based animation loop control
- Conditional animation stopping for performance optimization

### 📌 Math & Physics-Based UI
- Linear Interpolation (LERP):
  - Smoothly transitions cursor position
  - Creates natural motion effect
- Distance-based movement logic

### 📌 Performance Optimization
- Avoiding unnecessary animation frames
- Stopping animation when cursor reaches target
- Efficient UI updates instead of continuous loops

---

## ⚙️ How It Works

1. System cursor is hidden
2. A custom `div` acts as the cursor
3. Mouse movement updates target coordinates (`mx`, `my`)
4. A lerp function smoothly moves the cursor toward the target
5. `requestAnimationFrame` ensures 60fps smooth animation
6. Animation stops automatically when cursor is stable

---

## 🧩 Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (No libraries)

---

## 📈 Learning Outcome

This project helps in understanding:

- How browsers render animations
- Difference between direct DOM updates vs frame-based updates
- How smooth UI interactions are built in real-world applications
- Core principles behind modern frontend micro-interactions

---

## 🔥 Future Improvements

- Add hover scaling effects on interactive elements
- Add magnetic cursor behavior for buttons
- Add trail particles / multi-dot cursor effect
- Integrate GSAP for advanced animation control

---

## 👨‍💻 Author

Built with focus on mastering frontend fundamentals and advanced UI interactions.

---

⭐ If you like this project, consider giving it a star!
