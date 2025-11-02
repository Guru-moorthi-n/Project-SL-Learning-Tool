var PassedValue = localStorage.getItem('pass-value');
console.log(PassedValue);

document.querySelector("#Title").textContent = PassedValue + " in ASL";
document.querySelector("#PageHead").textContent = PassedValue;

// Num Btns Click Animation and Passing Clicked Btn Value to next page
var lengthOfNumBtns = document.querySelectorAll(".NumItmes").length;
for (var i=0; i<lengthOfNumBtns; i++){
    document.querySelectorAll(".NumItmes")[i].addEventListener("click", function(e){
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}

// Common Greetings Click Animation and Passing Clicked Btn to next page
var lengthOfCgBtns = document.querySelectorAll(".cgItems").length;
for (var j = 0; j < lengthOfCgBtns; j++){
    document.querySelectorAll(".cgItems")[j].addEventListener("click", function(e){
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton2 = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton2);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}

// Script for Days & Time all btns and go to next page with value
var lengthOfDaysBtn = document.querySelectorAll(".DTBtns").length;
for (var d = 0; d < lengthOfDaysBtn; d++) {
    document.querySelectorAll(".DTBtns")[d].addEventListener("click", function(e){
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton3 = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton3);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}

// Script for Family and People Btns and go to next page with value(id)
var lengthOfFpBtns = document.querySelectorAll(".FPBtns").length;
for (var f = 0; f < lengthOfFpBtns; f++){
    document.querySelectorAll(".FPBtns")[f].addEventListener("click", function(e){
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton4 = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton4);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}

// Script for Emotions and Feelings Btns and go to the next page with values(id)
var lengthOfEFBtns = document.querySelectorAll(".EFBtns").length;
for (var g = 0; g < lengthOfEFBtns; g++) {
    document.querySelectorAll(".EFBtns")[g].addEventListener("click", function(e){
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton5 = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton5);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}

var lengthOfCBtns = document.querySelectorAll(".CBtns").length;
for (var h = 0; h < lengthOfCBtns; h++) {
    document.querySelectorAll(".CBtns")[h].addEventListener("click", function(e) {
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton6 = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton6);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}

var lengthOfFDBtns = document.querySelectorAll(".FDBtns").length;
for (var i = 0; i < lengthOfFDBtns; i++) {
    document.querySelectorAll(".FDBtns")[i].addEventListener("click", function(e) {
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton7 = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton7);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}

var lengthOfPDBtns = document.querySelectorAll(".PDBtns").length;
for (var l = 0; l < lengthOfPDBtns; l++) {
    document.querySelectorAll(".PDBtns")[l].addEventListener("click", function(e) {
        this.classList.add("pressed");
        setTimeout(() => {
            this.classList.remove("pressed");
        }, 150);

        e.preventDefault();
        const clickedButton8 = this.getAttribute("id");
        localStorage.setItem('pass-value2', clickedButton8);

        window.location.href = "./LearnPage2/LearnPage2.html";
    });
}


// Functions for Change Content based on Passed values i.e. Category items
function UnHiddenNumbers() {
    const element = document.getElementById('Numbers');
    element.hidden = !element.hidden; 
    document.getElementById("Numbers").classList.add("grid-container1");
}

function UnHideCG() {
    const element = document.getElementById('Common Greetings');
    element.hidden = !element.hidden; 
    document.getElementById("Common Greetings").classList.add("grid-container2");
}

function UnHideDT() {
    const element = document.getElementById('Days, Months & Time');
    element.hidden = !element.hidden; 
    document.getElementById("Days, Months & Time").classList.add("grid-container3");
}

function UnHideFP() {
    const element = document.getElementById('Family & People');
    element.hidden = !element.hidden; 
    document.getElementById("Family & People").classList.add("grid-container4");
}

function UnHideEF() {
    const element = document.getElementById("Emotions & Feelings");
    element.hidden = !element.hidden;
    document.getElementById("Emotions & Feelings").classList.add("grid-container5");
}

function UnHideC() {
    const element = document.getElementById("Colors");
    element.hidden = !element.hidden;
    document.getElementById("Colors").classList.add("grid-container6");
}

function UnHideFD() {
    const element = document.getElementById("Food & Drinks");
    element.hidden = !element.hidden;
    document.getElementById("Food & Drinks").classList.add("grid-container7");
}

function UnHidePD() {
    const element = document.getElementById("Places & Directions");
    element.hidden = !element.hidden;
    document.getElementById("Places & Directions").classList.add("grid-container8");
}

if (PassedValue === "Numbers") {
    UnHiddenNumbers();
}
else if (PassedValue === "Common Greetings") {
    UnHideCG();
}

else if (PassedValue === "Days, Months & Time") {
    UnHideDT();
}

else if (PassedValue === "Family & People") {
    UnHideFP();
}

else if (PassedValue === "Emotions & Feelings") {
    UnHideEF();
}

else if (PassedValue === "Colors") {
    UnHideC();
}

else if (PassedValue === "Food & Drinks") {
    UnHideFD();
}

else if (PassedValue === "Places & Directions") {
    UnHidePD();
}