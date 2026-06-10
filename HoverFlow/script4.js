const elems = document.querySelectorAll(".elem");

elems.forEach((elem) => {
  elem.addEventListener("mouseenter", () => {
    const img = elem.querySelector("img");
    img.style.left = "360px";
    img.style.opacity = "1";
  });

  elem.addEventListener("mouseleave", () => {
    const img = elem.querySelector("img");
    img.style.left = "-350px";
    img.style.opacity = "0";
  });
});