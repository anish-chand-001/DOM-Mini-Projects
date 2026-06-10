// var main = document.getElementById("main");
// var cursor = document.getElementById("cursor");

// let mouseX = 0;
// let mouseY = 0;

// let cursorX = 0;
// let cursorY = 0;

// main.addEventListener("mousemove", function (dets) {
//     mouseX = dets.clientX;
//     mouseY = dets.clientY;
// });

// // Use pageX/pageY OR account for #main's offset
// main.addEventListener("mousemove", function (dets) {
//     let rect = main.getBoundingClientRect();
//     mouseX = dets.clientX - rect.left;
//     mouseY = dets.clientY - rect.top;
// });

// function animate() {
//     cursorX += (mouseX - cursorX) * 0.3;
//     cursorY += (mouseY - cursorY) * 0.3;

//     cursor.style.left = cursorX + "px";
//     cursor.style.top = cursorY + "px";

//     requestAnimationFrame(animate);
// }

// animate();



// ----------------------------------------------------------------------------

// ----------------------------------------------------------------------------


document.body.style.cursor = "none";



const cursor = document.getElementById("cursor");

window.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top  = e.clientY + "px";
});



// ─── OPTIONAL: silky lerp trail (purely cosmetic) ───────────────────────────
// Only add this block if you WANT a trailing effect.
// Remove it entirely for 1:1 instant cursor tracking.

let mx = 0, my = 0, cx = 0, cy = 0;
let rafId;

window.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  if (!rafId) rafId = requestAnimationFrame(lerp);
});

function lerp() {
  cx += (mx - cx) * 0.35;
  cy += (my - cy) * 0.35;
  cursor.style.left = cx + "px";
  cursor.style.top  = cy + "px";
  rafId = Math.abs(mx - cx) > 0.3 || Math.abs(my - cy) > 0.3
    ? requestAnimationFrame(lerp)
    : null;                   // ← stops rAF when idle (no wasted frames)
}