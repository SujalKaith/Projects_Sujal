const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies" ;

const dropdownSelects = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("form button");
let msg = document.querySelector(".msg")

let curr1 = "USD";
let curr2 = "INR";

let check = 1;
for(let select of dropdownSelects) {
    for(let code in countryList) {
        let option = document.createElement("option");
        option.innerText = code;
        option.value = code;
        if(code == "USD" && select.name === "from"){
            option.selected = true;
        }
        if(code == "INR" && select.name === "to"){
            option.selected = true;
        }
        select.append(option);
    }
};

dropdownSelects[0].addEventListener("change", (evt)=>{
    // console.log(evt);
    // console.log(evt.target);
    curr1 = updateFlag(evt.target); // evt.target simply tells the change.
});
dropdownSelects[1].addEventListener("change", (evt)=>{
    curr2 = updateFlag(evt.target);
});
const updateFlag = (element) => {
    let currCode = element.value ;
    // console.log(element.value);
    let newFlag = countryList[currCode];
    // console.log(newFlag);
    let flagURL = `https://flagsapi.com/${newFlag}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = flagURL;

    msg.style.border = "none";
    msg.innerText = "";

    return currCode;
};


btn.addEventListener("click", async(evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value ;
    if(amtVal=="" || amtVal<1){
        amtVal = 1;
        amount.value = 1;
    }

    const rateURL = `${BASE_URL}/${curr1.toLowerCase()}.min.json`;
    let response = await fetch(rateURL);
    let rates = await response.json();
    let currRates = rates[curr1.toLowerCase()];
    let conversionRate = currRates[curr2.toLowerCase()];
    let approxValue = conversionRate.toFixed(2)*amtVal; 
    // console.log(rates[curr1.toLowerCase()]);
    // console.log(conversionRate);
    // console.log(Math.round(conversionRate*amtVal));
    
    msg.style.border = "2px solid green";
    msg.innerText = `${amtVal} ${curr1} = ${approxValue} ${curr2}`;
});