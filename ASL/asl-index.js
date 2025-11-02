var lengthOfButtons = document.querySelectorAll(".alphaItmes").length;

for (var i = 0; i < lengthOfButtons; i++) {
    document.querySelectorAll(".alphaItmes")[i].addEventListener("click", function () {
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);
    });

}



var lengthOfAlphaBtns = document.querySelectorAll(".alphaItmes").length;
console.log(lengthOfAlphaBtns);

for (var j = 0; j < lengthOfAlphaBtns; j++) {
    document.querySelectorAll(".alphaItmes")[j].addEventListener("click", function (e) {

        e.preventDefault();
        const clickedButton = this.getAttribute("id");
        localStorage.setItem('pass-value', clickedButton);


        window.location.href = "../Learn Page/learn.html";

    });
}


var lengthOfCateBtns = document.querySelectorAll(".CateBtns").length;
console.log(lengthOfCateBtns);

for (var k = 0; k < lengthOfCateBtns; k++) {
    document.querySelectorAll(".CateBtns")[k].addEventListener("click", function (e) {

        e.preventDefault();
        const clickedButton = this.getAttribute("id");
        localStorage.setItem('pass-value', clickedButton);


        window.location.href = "../Learn Page/Cate Learning/CateLearn.html";

    });
}