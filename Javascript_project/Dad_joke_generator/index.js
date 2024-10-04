
const btnE1 =document.getElementById("btn")

const 

const apiKey ="rx0OjzpRCGHu/G+8OpLlA==DqBLV8Ch3e1dJz5";

const options = {
    method:"GET",
    Headers:{
        "X-Api-Key": apiKey,
    },
};

const apiURL = "https://api.api-ninjas.com/v1/dadjokes?limit=1"

 async function getJoke(){
    const response = await fetch(apiURL,options)
    const data = await response.json()
    console.log(data[0])
}

btnE1.addEventListener("click", getJoke)