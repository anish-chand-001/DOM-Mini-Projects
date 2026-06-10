# Friendify 👥

A beginner-friendly DOM manipulation project that simulates a simple social media friend request system.

Users can toggle between **Add Friend** and **Remove Friend**, while the UI updates dynamically without refreshing the page.

---
## 📸 Preview

![Friendify Preview](./preview.png)


---
## 🚀 Features

* Dynamically render user cards from JavaScript data
* Toggle friend status with a button click
* Update text content in real time
* Dynamically add and remove CSS classes
* Event delegation using a single event listener
* Store user information using JavaScript objects
* Generate UI elements using DOM methods

---

## 📚 Concepts Practiced

### 1. DOM Selection

Selecting elements from the page using:

```javascript
document.getElementById()
```

---

### 2. Dynamic DOM Creation

Creating elements using:

```javascript
document.createElement()
```

and injecting content dynamically.

---

### 3. Rendering Data

Converting JavaScript objects into UI components.

```javascript
usersData.forEach(...)
```

---

### 4. Template Literals

Generating dynamic HTML using:

```javascript
card.innerHTML = `...`
```

---

### 5. Event Delegation

Instead of attaching listeners to every button individually, a single listener is attached to the parent container.

```javascript
container.addEventListener("click", ...)
```

Benefits:

* Better performance
* Cleaner code
* Easier scalability

---

### 6. Data Attributes

Storing custom information inside elements.

```javascript
card.dataset.userId
```

---

### 7. DOM Traversal

Finding related elements using:

```javascript
closest()
querySelector()
```

---

### 8. Class Manipulation

Updating UI states using:

```javascript
classList.add()
classList.remove()
classList.replace()
```

---

### 9. Text Content Updates

Changing UI dynamically using:

```javascript
textContent
```

---

### 10. State-Based UI Updates

Updating the interface based on the current application state.

Examples:

* Stranger → Friend Added
* Add Friend → Remove Friend

---

## 🛠 Tech Stack

* HTML
* CSS
* JavaScript (Vanilla JS)

---

## 🎯 Learning Outcome

This project teaches the foundations of DOM manipulation and interactive UI development without using any framework.

After completing this project, you'll understand how modern frontend applications dynamically update the user interface based on user interactions.
