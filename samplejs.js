document.addEventListener("DOMContentLoaded",function(){

const heroBtn=document.querySelector(".hero button");

//selecting section itself
const heroSection=document.querySelector(".hero");

//added a "click event" to the button
heroBtn.addEventListener("click",()=>{

//showed a pop-up message box
alert("Welcome to the Indian Defence Forces Website!");

//changed text content of <h1>
heroSection.querySelector("h1").textContent="Join Indian Defence Today!";

//changed text content of button
heroBtn.textContent="Explore again";
}
);

//==========================================================
// [2] Card Titles Color Change
//==========================================================

//select all <h3> elements with class "card"
const cards=document.querySelectorAll(".cards h3");

//create an array of 3 colors
const colors=["#e74c3c","#3498db","#f1c40f"];

//go through each card one by one
cards.forEach((ele, index)=>{

    //change the text color of each <h3> to one of the colors
    ele.style.color=colors[index];

});

/*===========================================================

const cards=document.querySelector(".card h3");
cards.querySelector("h3").color=["#f5f1f2ff"]

const cards=document.querySelectorAll(".card h3");
cards.querySelector(".card h3").color=["#"];

=========================================================== */

const carder=document.querySelectorAll(".card");

const backgrounds=["#08ee32ff","#12aeddff","#e6dd3dff"];

carder.forEach((card,index)=>{
    card.style.background=backgrounds[index];

});  

// ================================================================
// [2] Notice Board Blink
// ================================================================

const notice=document.querySelector("aside p");

let visible=true;

setInterval(()=>{
    notice.style.visibility=visible?"hidden":"visible";
    visible=!visible;
},1000);

// ===============================================================
// [3] Form Submission Validation
// ===============================================================

const form=document.querySelector("form");

const genderInputs = document.querySelectorAll ('input[name="gender"]');

const divisonSelect = document.querySelector('Select');

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name=form.querySelector('input[type="text').value;
    const email=form.querySelector('input[type="email').value;

    if(name === "" || email===""){

        alert("Please fill all required fields...!");
         return;
    }

    let gender="";

    genderInputs.forEach(input=>{

        if(input.checked){
            gender=input.nextSibling.textContent.trim();
        }
    })

    if (gender==='Male' && divisonSelect.value==='Army'){
        alert(`Army suits your profile, ${name}!`);
    }
    else if (gender==='Female' && divisonSelect.value==='Navy'){
        alert(`Navy suits your profile, ${name}!`);
    }
    else{
        alert(`Thank You ${name}! Your Application has been successfully submitted.`)
    }

    form.reset();



















})




});