var PassedValue = localStorage.getItem('pass-value');

// Chanmging the Text contents based on the alphabet or category
function Content (type) {
    document.getElementById("H1-Content").textContent = type + ": " + PassedValue;
    document.querySelector("#Title-Content").textContent = PassedValue;
}
function DespContent (value) {
    document.querySelector("#Description-Content").textContent = value + "''" + PassedValue + "''";
}

// Playing Audio
document.querySelector("#AudioBtn").addEventListener("click", function(){
    var audio = new Audio("../ASL/assets/Audio/" + PassedValue + ".mp3");
    audio.play();
});


if (PassedValue === "A") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137009398/video/letter-a-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=iUQzjq2Q7J2cmD2HxtrdvVvtSH7gU2tOlOLOxfb80NE=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "B") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137017638/video/letter-b-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=PA2dC6PrzFxSH7BZhtH1HN2ZXstWkd4eA5kvmSvZ6TQ=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "C") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137014775/video/letter-c-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=JvNn3pnOprehAMw3TOUej8o4mwkWilVdvU7ZjOW9nyQ=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "D") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137035177/video/letter-d-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=y5CC5jdVpHMn1VeQKQ6fJ7-PXjsVKN2whTuPOb9nJMU=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "E") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137041585/video/letter-e-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=p5frbpOD9TdiyCP6l5or7qDbx-o2pKuHxDTny-RDeMk=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "F") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137013048/video/letter-f-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=fuXB2CwGn1O7GiyzRo--0lcxPoiFQyQAOOh1uugo0Pk=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "G") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137010883/video/letter-g-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=0F3eYvRkWzwXFfFwbDQw6VKbxce7Ml6loRTzm_OXKlE=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "H") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137024770/video/letter-h-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=NrvUVs8-3VIqnFGbOnWcIl2vLevoDZgihdMm1yECMEw=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "I") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137021875/video/letter-i-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=Rc9z2zftRHDgvtFilhlsM_8qPwygqb6M6GX0smRx9Qc=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "J") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137033493/video/letter-j-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=KcxHimlp_qTX_7-97KNr6qZl3GFDpBBSOB3_qTq0aTQ=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "K") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137043978/video/letter-k-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=JlsZE09LPFe3UdFvvRSbF2p8bCzL7jVdOKJxsCBR2o0=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "L") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137022963/video/letter-l-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=Z3BHElg5W55jtRjiqzRTyx-cBRZwm-nfIA32tdz-g5s=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "M") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137013654/video/letter-m-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=f9suzGu3WYFIFcqnpQcerYv__gpRqgcYLarTUjVdtuM=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "N") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137025773/video/letter-n-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=hoZlzW6qNKBRJ3FH4t1q5LodzPLFnjM3Ydlolioa1jc=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "O") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137026495/video/letter-o-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=PAJUL4aqq2HXInp1sbUFTO9QODjDm4Hhq3iDuQXBDM0=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "P") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137032715/video/letter-p-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=js9szXLBKEtPhiONPpsYPvAYi3A0OvnczNBP3H4XuhM=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "Q") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137042496/video/letter-q-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=J0Uq8FGiSDMz6nSz6gPaBgqhZTKkpLvcQXmNq1P4i8E=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "R") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137015182/video/letter-r-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=Mbtxi7rR2-aQoFw9q3gB6Yu1CxVaEm5T5C9GVQXHIvA=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "S") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137021433/video/letter-s-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=0-TSLHdwBr31jSaidy7Ule8TDQ4rt3-ht4KTMtcNr_c=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "T") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137033683/video/letter-t-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=ef3CpXIN9U48pKkwsTf-dFVBn656RdxMScGy54UEKfg=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "U") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137015700/video/letter-u-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=fRdDs6jGBqYYT9DQkINw9cgrj7HsRJeoCf-1zX4E6T4=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "V") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137036722/video/letter-v-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=zVlSBTwYo5JiMbAOMdiVZysTdv3TWlkbJU_aUvfco3Y=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "W") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137043879/video/letter-w-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=qHDXp5rzKyg1wYjtcHp6NJsw-pkNODQvDOjIhmfWJ6A=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "X") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137020574/video/letter-x-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=-Ofqrhgg1-teqXaaeWnt0a3w9lOaj36RCTY2EcTtF8U=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "Y") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137018464/video/letter-y-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=S-BJnpa3SiyqvfzpwiqqZ72n8nNjEGs5s6aqnNBdwpk=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else if (PassedValue === "Z") {
    document.querySelector("#LearnVideo").innerHTML = "<source id='VideoLink' src='https://media.istockphoto.com/id/1137027185/video/letter-z-in-sign-language-hand-on-background-communication-for-deaf-lesson.mp4?s=mp4-640x640-is&k=20&c=YgMWr77ZxLAA_CxbK1UCeewJ1BHmphRkG_E9HMEGr1I=' type='video/mp4'> Your Browser does not support the video type.";
    Content("Letter");
    DespContent("The alphabet letter ");
}

else {
    alert("Not Available");
}


// Btn click effect
document.querySelector("#AudioBtn").addEventListener("click", function () {
    this.classList.add("pressed");
    setTimeout(() => {
        this.classList.remove("pressed");
    }, 150);
});