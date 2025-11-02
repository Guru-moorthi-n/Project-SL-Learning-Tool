var lengthOfButtons = document.querySelectorAll(".Slbtn").length;

for (var i = 0; i < lengthOfButtons; i++) {
    document.querySelectorAll(".Slbtn")[i].addEventListener("click", function () {
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);
    });

}