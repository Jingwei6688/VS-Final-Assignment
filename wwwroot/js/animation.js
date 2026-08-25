const title = document.getElementById("mainTitle");
let scaleValue = 1;
let grow = true;
function animateText() {
    if (grow) {
        scaleValue += 0.0005;
        if (scaleValue >= 1.15) grow = false;
    } else {
        scaleValue -= 0.0005;
        if (scaleValue <= 0.9) grow = true;
    }
    title.style.transform = `scale(${scaleValue})`;
    requestAnimationFrame(animateText);
}
animateText();