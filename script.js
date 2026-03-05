function showImage(img) {
    console.log("Image hovered or focused");

    let display = document.getElementById("display");
    display.style.backgroundImage = "url('" + img.src + "')";
    display.textContent = img.alt;
}

function hideImage() {
    console.log("Mouse left or blur triggered");

    let display = document.getElementById("display");
    display.style.backgroundImage = "url('')";
    display.textContent = "Hover over or focus on an image below to display it here.";
}

function addTabFocus() {
    console.log("Page loaded - adding tabindex");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}