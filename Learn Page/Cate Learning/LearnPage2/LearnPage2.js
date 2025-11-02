var PassedValue2 = localStorage.getItem('pass-value2');
console.log(PassedValue2);

document.querySelector("#learnPage2Title").textContent = "Learning " + PassedValue2 + " in ASL";

// Chanmging the Text contents based on the category
function Content(type) {
    document.getElementById("H1-Content").textContent = type + ": " + PassedValue2;
    document.querySelector("#Title-Content").textContent = PassedValue2;
}
function DespContent(value) {
    document.querySelector("#Description-Content").textContent = value;
}

function ReLoad() {
    document.querySelector("#LearnAgain").addEventListener("click", function () {
        location.reload();
    });
}

function LearnMore() {
    document.querySelector("#LearnMore").addEventListener("click", function () {
        window.location.href = "../CateLearn.html";
    });
}

function GoToHome() {
    document.querySelector("#GoToHome").addEventListener("click", function () {
        window.location.href = "/ASL/asl.html";
    });
}

// Numbers
if (PassedValue2 === "1 to 10") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/6r8HDsBMk1E?si=a4Fj4filRVT-7wV0&start=5&end=22&loop=1&controls=0&rel=0");
    Content("Numbers");
    DespContent("The Numbers from 1 to 10");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "11 to 20") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/6r8HDsBMk1E?si=a4Fj4filRVT-7wV0&start=23&end=41&loop=1&controls=0&rel=0");
    Content("Numbers");
    DespContent("The Numbers from 11 to 20");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "21 to 50") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/6r8HDsBMk1E?si=a4Fj4filRVT-7wV0&start=42&end=104&loop=1&controls=0&rel=0");
    Content("Numbers");
    DespContent("The Numbers from 21 to 50");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "51 to 100") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/6r8HDsBMk1E?si=a4Fj4filRVT-7wV0&start=105&loop=1&controls=0&rel=0");
    Content("Numbers");
    DespContent("The Numbers from 50 to 100");
    ReLoad();
    LearnMore();
    GoToHome();
}

// Greetings
else if (PassedValue2 === "Hello") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/U9Ue-LqKNo4?si=DMYfEwZesZuCPBKc&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("General greeting ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Hi") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/SsWdnbQanT0?si=9Kzy3qwsPyNp-AAo&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Informal greeting ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Good Morning") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/r9gCipM-wn0?si=tlws9LtlAanY9PVu&start=190&end=199&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Greeting before noon ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Good Afternoon") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://giphy.com/embed/l4JzaRsX52k8glIFa");
    Content("Greetings");
    DespContent("Greeting in the afternoon ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Good Evening") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://giphy.com/embed/l4JzdrbDeU2lMMrde");
    Content("Greetings");
    DespContent("Greeting in the evening ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Good Night") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://giphy.com/embed/l4Jz5WK4Uddr8KsSc");
    Content("Greetings");
    DespContent("Used before sleeping ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "How are you?") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/CBw6eipIloQ?si=vVTa0XsJ4rXrhtk7&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Asking someone's well-being ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "I’m fine") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/CAOlT3PF-KA?si=2pNvDmHCnp4xeUWu&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Responding to 'How are you?' ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "What’s up?") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/GQ6-AOwTyPU?si=NsTgauo_BGsiy3Zi&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Informal greeting (casual) ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Nice to meet you") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/1UpLG1Hyk3U?si=55723NiyDj3YwQmz&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("When meeting someone for the first time ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Long time no see") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/UIUF6rR5D1E?si=Ks4OKBMBtUG3DBaq&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Greeting after a long time ");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Welcome") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/mwT89aw2Tk4?si=iyL5IwoeSjv5y2zp&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Greeting someone warmly");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Goodbye / Bye") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/SwhzH7GLL1k?si=n3VpoYslpKP7N2fh&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("General farewell");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "See you later") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/vixEin5-A08?si=E4IpNXFBIY_eRKvx&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Informal goodbye");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Take care") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0AmNo_jm9is?si=N-9vw21W8LzqwyTi&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Parting phrase");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Have a nice day") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/EqXA5neYswc?si=UJd5lijOZcc_UX8x&start=3&end=15&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Wishing well");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Have a good night") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/NbxNIICCY18?si=fMLT3fESxdYVKODg&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Before someone sleeps");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Miss you") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.shutterstock.com/shutterstock/videos/3675040163/preview/stock-footage-smiling-man-on-video-call-using-sign-language-to-say-that-he-misses-someone-successful-business.webm");
    Content("Greetings");
    DespContent("Emotional greeting");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "It’s been a while") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://player.vimeo.com/external/391198150.sd.mp4?s=12758ae4248ad726c4b9f73bb5c7300753424a02&profile_id=164");
    Content("Greetings");
    DespContent("After not seeing someone for a long time");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "How was your day?") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://media.signbsl.com/videos/asl/mariekatzenbachschool/mp4/How%20was%20your%20day.mp4");
    Content("Greetings");
    DespContent("Friendly follow-up question");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "What’s your name?") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lMTsarZm9I4?si=_TjksLNv92A3p-z8&start=364&end=375&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Asking someones name");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "My name is ___") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0FcwzMq4iWg?si=-Rc3vinqB-0xo_Hr&start=306&end=334&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Introducing your name");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Please") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/8csk-RR1T2o?si=Z4pxkYKBo9CfL-Yt&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Polite request word");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Thank you") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/qlWPnATjNx0?si=vldZGhdwB7vCLN7c&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Showing gratitude");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "You’re welcome") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://giphy.com/embed/3o7TKSRNcdPmcNmTGo");
    Content("Greetings");
    DespContent("Responding to thanks");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Sorry") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/fdNxdJs7xmA?si=Sb3_pQHr5LU3b0fV&start=700&end=713&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Apology");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Excuse me") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/EYoEGN6ybhw?si=aa6-jR8h-hpOwqa0&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Getting attention or apologizing");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Yes") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/axtjlIrxPm0?si=78Iz5rp4VTO2Py2a&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Affirmative answer");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "No") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/RPhIKkeFFfo?si=Cppa4L7EhSmBc0TR&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Negative answer");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Okay / OK") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/yvN3CKE5pus?si=pe1nASTqYFg_UlU3&loop=1&controls=0&rel=0");
    Content("Greetings");
    DespContent("Agreement or understanding");
    ReLoad();
    LearnMore();
    GoToHome();
}

// Days of the Week
else if (PassedValue2 === "Monday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=Xl3Ig8mAM8uxPkho&start=47&end=57&loop=1&controls=0&rel=0");
    Content("Days of the Week");
    DespContent("First Day of the Week");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Tuesday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=Xl3Ig8mAM8uxPkho&start=58&end=68&loop=1&controls=0&rel=0");
    Content("Days of the Week");
    DespContent("Second Day of the Week");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Wednesday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=Xl3Ig8mAM8uxPkho&start=68&end=78&loop=1&controls=0&rel=0");
    Content("Days of the Week");
    DespContent("Third Day of the Week");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Thursday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=Xl3Ig8mAM8uxPkho&start=79&end=90&loop=1&controls=0&rel=0");
    Content("Days of the Week");
    DespContent("Fourth Day of the Week");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Friday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=Xl3Ig8mAM8uxPkho&start=90&end=100&loop=1&controls=0&rel=0");
    Content("Days of the Week");
    DespContent("Fifth Day of the Week");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Saturday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=Xl3Ig8mAM8uxPkho&start=101&end=110&loop=1&controls=0&rel=0");
    Content("Days of the Week");
    DespContent("Sixth Day of the Week");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Sunday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=Xl3Ig8mAM8uxPkho&start=111&end=120&loop=1&controls=0&rel=0");
    Content("Days of the Week");
    DespContent("Seventh Day of the Week");
    ReLoad();
    LearnMore();
    GoToHome();
}

// Months of the Year
else if (PassedValue2 === "January") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=139&end=149&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("First month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "February") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=150&end=158&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Second month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "March") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=158&end=168&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Third month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "April") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=169&end=178&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Fourth month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "May") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=179&end=185&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Fifth month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "June") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=186&end=195&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Sixth month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "July") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=195&end=207&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Seventh month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "August") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=207&end=215&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Eigth month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "September") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=216&end=225&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Ninth month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "October") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=226&end=234&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Tenth month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "November") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=234&end=242&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Eleventh month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "December") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0M_33EKcPGE?si=KDkHDPiV9TQBaISd&start=243&end=250&loop=1&controls=0&rel=0");
    Content("Months of the Year");
    DespContent("Twelfth month of the Year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Today") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/SP8Uk_9EIeg?si=MEsPHQctTMuL44ZU&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("The current Day");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Yesterday") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/fg9huEPjFBQ?si=XohPm5Tqif-f4Fl2&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("The day before the current day (or) The previous day");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Tomorrow") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/w804rLtL0p0?si=Y3u6l0hKYrCsdUoA&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("The day following today (or) The day after");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Week") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/nVUL0OPky9Q?si=IzpjkZOVcOWdrlpr&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("A period of seven days");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Month") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/QZhDE_zBdho?si=b1R-bAyg5N2HsP7i&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("A unit of time, typically one of the twelve periods that make up a year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Year") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Y-FzX6ag0H4?si=xR7Iy_Y299D79u9f&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("A unit of time, typically one of the twelve periods that make up a year");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Day") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/JtNGwjhdxL0?si=eJg7InQZZ5FlhRMM&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("'Day' generally refers to a 24-hour period, the time it takes for the Earth to rotate once on its axis");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Hour") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/7EqUOb3Q4jY?si=rcxRgErWhjcUhc3N&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("An hour is a unit of time, specifically one of the 24 divisions of a day, and is equivalent to 60 minutes");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Minute") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/vdyZJvUoga4?si=ZQhExH_XjuArwKmo&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("It most commonly refers to a unit of time equal to 60 seconds");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Second") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/CmVLGCiNJs4?si=7s4NZbfS7JBxR1sH&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("A unit of time, specifically 1/60th of a minute.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Morning") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/8zUFm3_8hNE?si=Twly5ETJrxgjdBFl&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("Morning is the part of the day that starts after sunrise and ends at noon.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Afternoon") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/OGPCFJrkrKY?si=-C9-sXi56WWnUNPt&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("The afternoon is the time of day that starts mid-day and ends in the evening.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Evening") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://giphy.com/embed/l0HlMsC7b9AdKviZG");
    Content("Basic Time Units");
    DespContent("Evening refers to the period of time between the end of the afternoon and the beginning of night.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Night") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Mtk3HGrQXUI?si=KxnszPgKGIBDMhh2&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("'Night' generally refers to the period of darkness between sunset and sunrise, when the sun is below the horizon.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Midnight") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://giphy.com/embed/l0HlIX61YRckjQyoo");
    Content("Basic Time Units");
    DespContent("Midnight is the moment at which one day ends and the next begins");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Noon") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/YY3XyDe_M0o?si=PDFHGHtbQHXQ6z0_&loop=1&controls=0&rel=0");
    Content("Basic Time Units");
    DespContent("Noon, also known as midday, refers to 12 o'clock in the daytime.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Mother") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/EhEGaJGYDwk?si=0Tb3pjgk2hLudZ5r&start=105&end=111&loop=1&controls=0&rel=0");
    Content("Immediate Family");
    DespContent("A mother is the female parent of a child.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Father") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/k_Cq8LUi3Uo?si=SHnnsQdf3ZWCoZEk&loop=1&controls=0&rel=0");
    Content("Immediate Family");
    DespContent("A father is the male parent of a child");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Parents") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/EhEGaJGYDwk?si=wsjb_rwnavL3uJ4w&start=463&end=475&loop=1&controls=0&rel=0");
    Content("Immediate Family");
    DespContent("A person's father or mother.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Brother") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/XfLz-9j795A?si=9bu-rRh8_NsdM1e2&loop=1&controls=0&rel=0");
    Content("Immediate Family");
    DespContent("A male sibling (a man or boy in relation to other sons and daughters of his parents).");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Sister") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0Z7NQ7_vUrk?si=wjY0LR1CVIZgeYsi&loop=1&controls=0&rel=0");
    Content("Immediate Family");
    DespContent("A female sibling (a woman or girl in relation to other daughters and sons of her parents).");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Grandmother") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/t_kbhQSY6WM?si=1Tia3pfAxz8RoCB6&loop=1&controls=0&rel=0");
    Content("Extended Family");
    DespContent("The mother of one's father or mother; the female grandparent in a family.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Grandfather") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/zLzaThiEx3w?si=4dUIoA1DUkhLJCL3&loop=1&controls=0&rel=0");
    Content("Extended Family");
    DespContent("The father of one's father or mother; the male grandparent in a family.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Family") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/j1ikvu5ZlEA?si=tVaNUUhstVqL_WJI&loop=1&controls=0&rel=0");
    Content("Family");
    DespContent("A group consisting of parents and their children, living together as a unit.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Son") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/y4FN3xF3-KQ?si=sgodHkVtMColAokb&loop=1&controls=0&rel=0");
    Content("Immediate Family");
    DespContent("A male child in relation to his parents.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Daughter") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/rvnjbUdgvtI?si=dO78FdPUjSwc2pZA&loop=1&controls=0&rel=0");
    Content("Immediate Family");
    DespContent("A female child in relation to her parents.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Friend") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/UUrVNEEo08s?si=hI7QRwPqkVohAQfI&loop=1&controls=0&rel=0");
    Content("People Around You");
    DespContent("A person with whom one has a bond of mutual affection, typically outside of family.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Baby") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/CW1go_LBqyk?si=gCVw0IgIWcMyATn3&loop=1&controls=0&rel=0");
    Content("People Around You");
    DespContent("A very young child, especially one newly or recently born.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Child") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Yqkw-eICA3E?si=MW1U3cnAnauiFp4o&loop=1&controls=0&rel=0");
    Content("People Around You");
    DespContent("A young human being below the age of puberty or below the legal age of majority.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Boy") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/x8xyD0z-YDs?si=NRjleIiqAoRP7Lq6&loop=1&controls=0&rel=0");
    Content("People Around You");
    DespContent("A male child or young man.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Girl") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/V38AVRIvDds?si=g9hxu2I7HSmqH2g1&loop=1&controls=0&rel=0");
    Content("People Around You");
    DespContent("A female child or young woman.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Man") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/uO-ykEJ2PPo?si=cROGNDgaCeeA5VzR&loop=1&controls=0&rel=0");
    Content("Common People Roles");
    DespContent("An adult male human.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Woman") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/UWrZIT9ni0c?si=vcK8dmJTryPPPcBs&loop=1&controls=0&rel=0");
    Content("Common People Roles");
    DespContent("An adult female human.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Person/People") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/KKQ_FEGIEMk?si=3IyUvpXqXUvRzBhl&loop=1&controls=0&rel=0");
    Content("Common People Roles");
    DespContent("A human being as an individual (Person) or collectively as a group (People).");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Teacher") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/HMM3SvSHDpo?si=LE80MvWqW0vWL9BR&loop=1&controls=0&rel=0");
    Content("Common People Roles");
    DespContent("A person who helps others to acquire knowledge, competence, or values.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Student") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/X9gZbrPKOIo?si=ZrQ_LIXHNvsn7fRt&loop=1&controls=0&rel=0");
    Content("Common People Roles");
    DespContent("A person who is learning, usually at a school or educational institution.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Husband") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/K1Ti15IVNC8?si=3fFYioOxFj792oRy&loop=1&controls=0&rel=0");
    Content("Social Relations");
    DespContent("A married man considered in relation to his spouse.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Wife") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lGKf_XPd6ao?si=4_ZMbWlpOjTOM4EO&loop=1&controls=0&rel=0");
    Content("Social Relations");
    DespContent("A married woman considered in relation to her spouse.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Uncle") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/yVjFtMzjOM8?si=i3tTG3P24myUac8X&loop=1&controls=0&rel=0");
    Content("Social Relations");
    DespContent("The brother of one's father or mother, or the husband of one's aunt.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Aunt") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Z0YDbVujoHo?si=4nIUqeBtnjl3WW5g&loop=1&controls=0&rel=0");
    Content("Social Relations");
    DespContent("The sister of one's father or mother, or the wife of one's uncle.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Cousin") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/8Rl3CJLO3Us?si=TQP89ttCHaUaKqGB&loop=1&controls=0&rel=0");
    Content("Social Relations");
    DespContent("The child of one's uncle or aunt; a relative of the same generation.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Happy") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/eFnpX2QeQcc?si=VJS1FgBaoWllRldX&loop=1&controls=0&rel=0");
    Content("Positive Emotions");
    DespContent("A feeling of pleasure, joy, or contentment.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Excited") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/-n5Ry0rp0JM?si=lWHgOZmmd3qi-it4&loop=1&controls=0&rel=0");
    Content("Positive Emotions");
    DespContent("A strong feeling of enthusiasm and eagerness.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Love/Like") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0n3i0VSB33I?si=lQseWlS3HJ1oX0qH&loop=1&controls=0&rel=0");
    Content("Positive Emotions");
    DespContent("A deep affection (Love) or fondness (Like) for someone or something.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Proud") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/JG8wHI8BxVI?si=X0erC4FZJqkLNih6&loop=1&controls=0&rel=0");
    Content("Positive Emotions");
    DespContent("A feeling of deep pleasure or satisfaction from one's own achievements or those of others.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Sad") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/isiTlAgYqh0?si=BP8Lf14SUANn7CKS&loop=1&controls=0&rel=0");
    Content("Negative Emotions");
    DespContent("A feeling of sorrow or unhappiness.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Angry") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/GMzNwS-LypE?si=-bc39V22bsi0RGLd&loop=1&controls=0&rel=0");
    Content("Negative Emotions");
    DespContent("A strong feeling of annoyance, displeasure, or hostility.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Frustrated") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/xvITbbfPJQs?si=PfLctPuGzCg3fyHw&loop=1&controls=0&rel=0");
    Content("Negative Emotions");
    DespContent("A feeling of being upset or annoyed due to difficulty or opposition.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Worried/Nervous") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Nm-MEiZ24mc?si=T0ymh9UQ8S2IE98w&loop=1&controls=0&rel=0");
    Content("Negative Emotions");
    DespContent("A feeling of anxiety or unease about something with an uncertain outcome.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Surprised") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/WrZ3p6nic9w?si=BBEw__7_Tr0cF4dg&loop=1&controls=0&rel=0");
    Content("Emotions");
    DespContent("A sudden feeling of wonder or astonishment caused by something unexpected.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Confused") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/TM65rO20uZE?si=TQj_BVNbP8dJDzpb&loop=1&controls=0&rel=0");
    Content("Emotions");
    DespContent("A state of being unable to think clearly or understand something.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Scared/Afraid") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/R14YJ-vqGAs?si=1PJB2XXvKcEgKFWc&loop=1&controls=0&rel=0");
    Content("Emotions");
    DespContent("A feeling of fear or being frightened by something.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Care/Friendly") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/0AmNo_jm9is?si=0TTecOYIxqzAxQCV&loop=1&controls=0&rel=0");
    Content("Emotions");
    DespContent("A feeling of concern, kindness, or showing love toward someone.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Disgusted/Bored") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/96s8Me6Hei0?si=PX0rm4GeJIwyTsaH&loop=1&controls=0&rel=0");
    Content("Emotions");
    DespContent("A feeling of dislike or distaste (Disgusted) or lack of interest (Bored).");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Red") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/rUHpdNebm_8?si=YBp3VzTbRXwOdiX-&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("The color of fire and blood, often associated with energy, passion, and love.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Blue") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/NOYh2xT6Hgc?si=FXzFjVCTCYeyVCbD&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("The color of the sky and sea, often associated with calm and peace.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Yellow") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/wohkInepErQ?si=YBY4XlVzuMelJn8g&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("A bright color often linked with sunlight, happiness, and energy.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Green") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/fYciqruLGlI?si=57nPjlXzgJmbSRSd&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("The color of nature, plants, and growth, symbolizing harmony and freshness.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Orange") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/oTh58_wgvQg?si=wgkBSb4OVva3aRMk&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("A vibrant mix of red and yellow, often representing enthusiasm and creativity.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Purple") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/rPKCOEZNng4?si=YRPUDsgJkjep93rY&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("A rich color often associated with royalty, luxury, and imagination.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Black") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/jWrsMGK2cr0?si=Ss8fLOd5eECqCnKt&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("The darkest color, symbolizing power, elegance, and mystery.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "White") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/8K1WAo3AiPw?si=uKdWoZ-Mhk_mbbXP&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("The lightest color, representing purity, cleanliness, and simplicity.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Brown") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Fax2JBAYe3E?si=XyKKxW5YDnDkr6ey&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("A natural color often linked with earth, stability, and reliability.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Pink") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Eq52ZGkPsyQ?si=bSbkvq1SoeepnmW5&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("A soft color often associated with love, kindness, and compassion.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Gray") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Eq52ZGkPsyQ?si=bSbkvq1SoeepnmW5&loop=1&controls=0&rel=0");
    Content("Colors");
    DespContent("A neutral color between black and white, often linked with balance and calm.");
    ReLoad();
    LearnMore();
    GoToHome();
}

// 🍎 FRUITS
else if (PassedValue2 === "Apple") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=d1OLiEbJRPPdbS0N&start=33&end=41&loop=1&controls=0&rel=0");
    Content("Fruits");
    DespContent("A round fruit with red or green skin and a sweet taste.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Banana") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=d1OLiEbJRPPdbS0N&start=62&end=70&loop=1&controls=0&rel=0");
    Content("Fruits");
    DespContent("A long curved fruit with a yellow peel and soft inside.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Oranges") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/oTh58_wgvQg?si=ufSvfAayfEGHTEWs&loop=1&controls=0&rel=0");
    Content("Fruits");
    DespContent("A round citrus fruit known for its sweet and tangy flavor.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Grapes") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=d1OLiEbJRPPdbS0N&start=136&end=145&loop=1&controls=0&rel=0");
    Content("Fruits");
    DespContent("Small round fruits that grow in bunches, often used to make wine.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Watermelon") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/j7Bp8c37hsM?si=XvEcsMAY56CsAQuI&loop=1&controls=0&rel=0");
    Content("Fruits");
    DespContent("A large fruit with green rind and sweet, juicy red flesh.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Strawberry") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=46xnkGoUB_54jpYJ&start=241&end=250&loop=1&controls=0&rel=0");
    Content("Fruits");
    DespContent("A small red fruit with seeds on the outside and a sweet flavor.");
    ReLoad(); LearnMore(); GoToHome();
}

// 🥕 VEGETABLES
else if (PassedValue2 === "Carrot") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=46xnkGoUB_54jpYJ&start=88&end=96&loop=1&controls=0&rel=0");
    Content("Vegetables");
    DespContent("An orange root vegetable that is crunchy and sweet.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Tomato") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=46xnkGoUB_54jpYJ&start=260&end=268&loop=1&controls=0&rel=0");
    Content("Vegetables");
    DespContent("A red juicy vegetable often used in salads and sauces.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Potato") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=Zeo80oqEqVp7dvHE&start=207&end=214&loop=1&controls=0&rel=0");
    Content("Vegetables");
    DespContent("A starchy tuber used in many dishes like fries and mashed potatoes.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Onion") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/CuCKBa9K6h4?si=3chX7KF-f6T5omiJ&loop=1&controls=0&rel=0");
    Content("Vegetables");
    DespContent("A vegetable with layers and a strong flavor, often used in cooking.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Lettuce") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/JOgR67d0Nqg?si=ktHMaBvYCnAklfgj&loop=1&controls=0&rel=0");
    Content("Vegetables");
    DespContent("A leafy green vegetable used mainly in salads.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Cucumber") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lwMt78485CE?si=Zeo80oqEqVp7dvHE&start=117&end=128&loop=1&controls=0&rel=0");
    Content("Vegetables");
    DespContent("A long green vegetable with watery flesh, used in salads.");
    ReLoad(); LearnMore(); GoToHome();
}

// 🍗 PROTEINS / MEAT
else if (PassedValue2 === "Chicken") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/mRcDP3rBWaY?si=cwy5BVBctx0I1pua&loop=1&controls=0&rel=0");
    Content("Proteins / Meat");
    DespContent("A common type of poultry eaten worldwide.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Beef") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lw5-jASkRxY?si=bQVOf5a5SRw7cvJA&start=81&end=91&loop=1&controls=0&rel=0");
    Content("Proteins / Meat");
    DespContent("Meat that comes from cattle, used in burgers and steaks.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Fish") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/WWmOTMu5-Zw?si=yLv5XSo7PVJDduoH&loop=1&controls=0&rel=0");
    Content("Proteins / Meat");
    DespContent("An aquatic animal eaten as food, rich in protein.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Egg") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lw5-jASkRxY?si=bQVOf5a5SRw7cvJA&start=143&end=150&loop=1&controls=0&rel=0");
    Content("Proteins / Meat");
    DespContent("A round or oval food produced by birds, commonly eaten for breakfast.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Bacon") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lw5-jASkRxY?si=bQVOf5a5SRw7cvJA&start=30&end=39&loop=1&controls=0&rel=0");
    Content("Proteins / Meat");
    DespContent("Bacon is traditionally made from pork.");
    ReLoad(); LearnMore(); GoToHome();
}

// 🥛 BEVERAGES / DRINKS
else if (PassedValue2 === "Water") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/JdUIxZaQXhE?si=foRtZxHoBf_0tjg5&loop=1&controls=0&rel=0");
    Content("Beverages / Drinks");
    DespContent("A clear, essential liquid that all living things need to survive.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Juice") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/nIKi8ZfwOgI?si=z-HI3A4JwleYK_Ao&start=106&end=113&loop=1&controls=0&rel=0");
    Content("Beverages / Drinks");
    DespContent("A drink made from the liquid of fruits or vegetables.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Coffee") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/nIKi8ZfwOgI?si=z-HI3A4JwleYK_Ao&start=78&end=88&loop=1&controls=0&rel=0");
    Content("Beverages / Drinks");
    DespContent("A hot drink made from roasted coffee beans.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Tea") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/nIKi8ZfwOgI?si=z-HI3A4JwleYK_Ao&start=89&end=97&loop=1&controls=0&rel=0");
    Content("Beverages / Drinks");
    DespContent("A hot or cold drink made by soaking tea leaves in water.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Soda") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/WNBUOQKZlS0?si=VBTBVlONp-w3BFeI&loop=1&controls=0&rel=0");
    Content("Beverages / Drinks");
    DespContent("A sweet, carbonated drink available in many flavors.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Milkshake") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/nIKi8ZfwOgI?si=z-HI3A4JwleYK_Ao&start=205&end=217&loop=1&controls=0&rel=0");
    Content("Beverages / Drinks");
    DespContent("A cold, sweet drink made with milk and ice cream.");
    ReLoad(); LearnMore(); GoToHome();
}

// 🍞 GRAINS / STAPLES
else if (PassedValue2 === "Bread") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/AZvMl18XRpU?si=5x-w1puJNDZ1Gjpf&loop=1&controls=0&rel=0");
    Content("Grains / Staples");
    DespContent("A baked food made from flour and water.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Rice") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/BXEC-vz4uUM?si=cwFkPEtUpmAaaPwR&loop=1&controls=0&rel=0");
    Content("Grains / Staples");
    DespContent("A small grain that is a staple food in many countries.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Pasta") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/IkZOItF7z3A?si=Z1X-12ncFZvim-Vf&loop=1&controls=0&rel=0");
    Content("Grains / Staples");
    DespContent("An Italian food made from dough, shaped into various forms.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Cereal") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/TYKgvinRUKM?si=ZB8ay_lCMCF02GB3&start=37&end=46&loop=1&controls=0&rel=0");
    Content("Grains / Staples");
    DespContent("Grains eaten for breakfast, often with milk.");
    ReLoad(); LearnMore(); GoToHome();
}

// 🧀 DAIRY
else if (PassedValue2 === "Milk") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/9G4EdzNj3_E?si=sN3yNddOt23Q0hSB&loop=1&controls=0&rel=0");
    Content("Dairy");
    DespContent("A white liquid produced by cows and used in many foods.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Cheese") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/emy-sm4FW6Y?si=vhKBOIiXRrNof6Lm&loop=1&controls=0&rel=0");
    Content("Dairy");
    DespContent("A solid food made from curdled milk.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Butter") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lw5-jASkRxY?si=cqZNnmVD25gKctqj&start=123&end=134&loop=1&controls=0&rel=0");
    Content("Dairy");
    DespContent("A yellow dairy product made from cream, used for cooking and spreading.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Yogurt") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lw5-jASkRxY?si=cqZNnmVD25gKctqj&start=151&end=159&loop=1&controls=0&rel=0");
    Content("Dairy");
    DespContent("A creamy, fermented milk product often eaten with fruit.");
    ReLoad(); LearnMore(); GoToHome();
}

// 🍫 SNACKS / SWEETS
else if (PassedValue2 === "Chocolate") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/krPp9btyu5M?si=TQUIgOsmerdv6r-R&loop=1&controls=0&rel=0");
    Content("Snacks / Sweets");
    DespContent("A sweet made from cocoa, often used in desserts.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Candy") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/kc--TivK0pE?si=XjdlsHVhpCUSjK13&loop=1&controls=0&rel=0");
    Content("Snacks / Sweets");
    DespContent("Small pieces of sweet food made with sugar.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Ice Cream") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/sJumc1hrpL0?si=gOCPU051VWO0NPCF&loop=1&controls=0&rel=0");
    Content("Snacks / Sweets");
    DespContent("A cold, sweet dessert made from cream and sugar.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Cookie") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/VQRrSFKLjPA?si=U_3FlsbgMje4tbpp&loop=1&controls=0&rel=0");
    Content("Snacks / Sweets");
    DespContent("A small, sweet baked treat, often with chocolate chips.");
    ReLoad(); LearnMore(); GoToHome();
}
else if (PassedValue2 === "Cake") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/ic5ElEZASt8?si=aY1FTpnO5ypAEMbK&loop=1&controls=0&rel=0");
    Content("Snacks / Sweets");
    DespContent("A soft, sweet baked dessert usually eaten on celebrations.");
    ReLoad(); LearnMore(); GoToHome();
}

// ----------------- PLACES & DIRECTIONS -----------------
else if (PassedValue2 === "School") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/i4Kje2D8Ggo?si=7KWPaRwTkxAZiVx4&start=91&end=100&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A building where students learn and teachers teach.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Home / House") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/Did4xfdHm9g?si=Iu6hEiwS5HMccoaA&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A place where you live with your family; your house.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Office") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/VZmyDNepbYA?si=vW0MSzhjBKIWbWcj&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A place where people work at their jobs.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Hospital") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/qEO3L1QQ3dM?si=0Nf87oDqiIdk0a7J&start=111&end=125&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A building where sick or injured people are given medical care.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Store") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/44ppSxGVpu4?si=ZZBklgLlo3Ays00x&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A place where you can buy goods or food.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Park") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/K8H3RXiqQxY?si=EcUzrWHMOad32vAC&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("An open area with trees, grass, and playgrounds for people to relax or play.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Restaurant") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/gqLwL33hXKg?si=MjZs-dNanRx3vMVr&start=59&end=73&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A place where you can eat food that is prepared and served.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Bathroom") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/CKoU0e667GM?si=fSM9q7m5oQAjqr8P&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A room with a toilet and sink, sometimes with a shower or bathtub.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Bank") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/gqLwL33hXKg?si=MjZs-dNanRx3vMVr&start=278&end=295&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A place where people keep or manage their money.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Church") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/gqLwL33hXKg?si=MjZs-dNanRx3vMVr&start=545&end=558&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("A building where people gather to worship or pray.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Left") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/UF4FKbEU8xs?si=T7Ofw2kgBeHvFqJo&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("The opposite direction of right; turn or move left side.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Right") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/-m9D0LPF88U?si=B3b4LZPcGD3cyh9z&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("The opposite direction of left; turn or move right side.");
    ReLoad();
    LearnMore();
    GoToHome();
}

// else if (PassedValue2 === "Straight") {
//     document.querySelector("#LearnVideo").setAttribute("src", "&loop=1&controls=0&rel=0");
//     Content("Places & Directions");
//     DespContent("Move in a direct line without turning left or right.");
//     ReLoad();
//     LearnMore();
//     GoToHome();
// }

else if (PassedValue2 === "Turn") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/iqfFki_YO1s?si=V1Metwtu2-2ULyat&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("Change direction to left or right.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Stop") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/TMrbC2flEVE?si=LKgSeDm6LlHZlMdl&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("To come to a complete halt or end movement.");
    ReLoad();
    LearnMore();
    GoToHome();
}

// else if (PassedValue2 === "Here") {
//     document.querySelector("#LearnVideo").setAttribute("src", "&loop=1&controls=0&rel=0");
//     Content("Places & Directions");
//     DespContent("In this place or position; nearby your current spot.");
//     ReLoad();
//     LearnMore();
//     GoToHome();
// }

// else if (PassedValue2 === "There") {
//     document.querySelector("#LearnVideo").setAttribute("src", "&loop=1&controls=0&rel=0");
//     Content("Places & Directions");
//     DespContent("In that place or position away from you.");
//     ReLoad();
//     LearnMore();
//     GoToHome();
// }

else if (PassedValue2 === "Near") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/F1Cw-cwebuE?si=7wKqmOXcaDEpmnzL&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("Close in distance or time; not far away.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Far") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/KupBzlpIQG4?si=jx4bXKwtO4NkViDx&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("At a great distance away.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else if (PassedValue2 === "Go") {
    document.querySelector("#LearnVideo").setAttribute("src", "https://www.youtube.com/embed/lZrlv8fldBs?si=Sd6cCaQ88UjlQ6PU&loop=1&controls=0&rel=0");
    Content("Places & Directions");
    DespContent("To move or travel from one place to another.");
    ReLoad();
    LearnMore();
    GoToHome();
}

else {
    alert("Not available");
    setTimeout(() => {
        window.location.href = "/ASL/asl.html";
    }, 500);
}