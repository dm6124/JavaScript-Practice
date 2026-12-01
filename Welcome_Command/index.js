function clique() {
    let heading = document.getElementById("inputBox").value;

    if (heading.trim() === "") {
        return
    }
    else {
        let heading1 = document.getElementById("MyH1");

        heading1.textContent = "Hi " + heading;
    }

}