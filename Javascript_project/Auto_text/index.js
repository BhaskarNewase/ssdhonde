const containerE1 = document.querySelector(".container")

const careers  =["Web Developer", "Nodejs Developer", "Front-end Developer"]

let careerIndex = 0;

let characterIndex = 0;

upadateText();

function upadateText(){
    characterIndex++

    containerE1.innerHTML = `<h1> I am ${careers[careerIndex].slice(0,1) === "I" ? "a" : "a"} 
    ${careers[careerIndex].slice(0,characterIndex)} </h1>`;


    if (characterIndex === careers [careerIndex].length){
        careerIndex++
        characterIndex = 0
    }

    if(careerIndex === careers.length){
        careerIndex=0;
    }
   setTimeout(upadateText,400)

}

