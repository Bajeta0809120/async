console.log("First message");
setTimeout(() => {
    console.log("Second message (after 2 seconds");
}, 2000);
console.log("Third message");

//

fetch("https://api.adviceslip.com/advice")
.then(response => response.json())
.then(data => {
    console.log("here is your advice:", data.slip.advice);
})
.catch(error => console.error("Error:", error));

///

async function getAdvice(){
    try{
        let response = await fetch("https://api.adviceslip.com/advice");
        let data = awaitresponse.json();
        crossOriginIsolated.log("Here is your advice:", data.slip.advice);
    } catch (error){
        console.error("Error", error);
    }
}
getAdvice();

//////

