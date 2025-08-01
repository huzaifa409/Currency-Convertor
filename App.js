const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromcurrency=document.querySelector(".from select");
const tocurrency=document.querySelector(".to select");
const msg= document.querySelector(".msg");

window.addEventListener("load",()=>
{
    msg.innerText="Enter Values for Conversion";
});


for(let select of dropdowns)
{
    for(let currcode in countryList)
    {
        let newoption=document.createElement("option");
        newoption.innerText=currcode;
        newoption.value=currcode;
        select.append(newoption);
    }

    select.addEventListener("change",(evt)=>
    {
        updateflag(evt.target);
    });
}

const updateflag= (element)=>
{
    let ccode=element.value;
    let countrycode=countryList[ccode];
    let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
   let image= element.parentElement.querySelector("img");
   image.src=newsrc; 
    
};

btn.addEventListener("click",async (evt)=>
{
    evt.preventDefault();
    let amount=document.querySelector("form input");
    let amountvalue = amount.value;
    if(amountvalue==""||amountvalue < 1)    
    {
        amountvalue = 1;
        amount.value= "1";
    }

    const url=`${BASE_URL}/${fromcurrency.value.toLowerCase()}/${tocurrency.value.toLowerCase()}.json`;
    let response = await fetch(url); 
    console.log(response);
    let data = await response.json();
    let rate = data[tocurrency.value.toLowerCase()];
    let finalamount= amountvalue*rate;
    msg.innerText=`${amount} ${fromcurrency.value} = ${finalamount} ${tocurrency.value}`;

});

