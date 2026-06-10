const container = document.querySelector("#container");
const heart = document.querySelector(".lucide-heart");

container.addEventListener("dblclick", () => {

    heart.style.opacity = "1";
    heart.style.transform = "translate(-50%, -50%) scale(2)";

    setTimeout(() => {
        heart.style.transform = "translate(-50%, -50%) scale(1)";
    }, 200);
    setTimeout(() => {
        heart.style.transform = "translate(-50%, -50%) scale(0.8)";
        heart.style.opacity = "0.8";
    }, 300);
    setTimeout(() => {
        heart.style.transform = "translate(-50%, -50%) scale(0.6)";
        heart.style.opacity = "0.6";
    }, 400);

    setTimeout(() => {
        heart.style.opacity = "0";
    }, 500);
});


