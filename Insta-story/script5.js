var arr = [
  {
    dp: "./img.png",
    story: "./img2.png",
  },
  {
    dp: "./img.png",
    story: "./img2.png",
  },
  {
    dp: "./img.png",
    story: "./img2.png",
  },
  {
    dp: "./img.png",
    story: "./img2.png",
  },
  {
    dp: "./img.png",
    story: "./img2.png",
  },
  {
    dp: "./img.png",
    story: "./img2.png",
  },
  {
    dp: "./img.png",
    story: "./img2.png",
  },
];
var stories = document.querySelector("#stories");
var fullScreen = document.querySelector("#full-screen");

var clutter = "";

arr.forEach(function (elem, idx) {
  clutter += `
    <div class="story" data-index="${idx}">
      <img src="${elem.dp}" />
    </div>
  `;
});

stories.innerHTML = clutter;

stories.addEventListener("click", function (event) {
  const target = event.target.closest(".story");
  if (!target) return;

  const idx = target.getAttribute("data-index");
  startStory(arr[idx].story);
});

function startStory(imageUrl) {
  const fill = document.getElementById("progress-fill");

  if (!fill) {
    console.error("❌ progress-fill not found in HTML");
    return;
  }

  fullScreen.style.display = "block";
  fullScreen.style.backgroundImage = `url(${imageUrl})`;

  fill.style.transition = "none";
  fill.style.width = "0%";

  fill.offsetHeight; // force reflow

  fill.style.transition = "width 3s linear";
  fill.style.width = "100%";
  fill.style.height="1%"

  setTimeout(() => {
    fullScreen.style.display = "none";
  }, 3000);
}