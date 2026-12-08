let hide = document.getElementById("hide");
let Photo = document.getElementById("Photo");

hide.addEventListener("click", () => {
    if (hide.textContent === "Hide") {
        Photo.style.visibility = "hidden";
        hide.textContent = "Show"
    }
    else {
        Photo.style.visibility = "visible";
        hide.textContent = "Hide";
    }

})

