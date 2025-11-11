

let nextButton = document.querySelector(".next-btn");
let textArea = document.querySelector("textarea");


nextButton.addEventListener("click",async(event)=>{
    // textArea.innerText = "Is here only the quote from API will get generated.";
    // console.log("Clicked");
    try{
        const response = await fetch("https://api.quotable.io/random");
        const data = await response.json();
        console.log(data);
    }
    catch(error){
        console.log("Error:"+error);
    }
});