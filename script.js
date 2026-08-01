/*dark button*/

const darkBtn=document.getElementById("darkModeBtn");
console.log(darkBtn);
darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("bg-dark");
    document.body.classList.toggle("text-white");
});



/*shop button */
const shopBtn1=document.getElementById("shopBtn1");
shopBtn1.addEventListener("click",function () {

    if (shopBtn1.innerText ==="Shop the Look") 
    {
    shopBtn1.innerText="done";
    } 
    else
    {
    shopBtn1.innerText="Shop the Look";
    }
});


const shopBtn2 = document.getElementById("shopBtn2");
shopBtn2.addEventListener("click", function ()
{
    if (shopBtn2.innerText==="Shop the Look") 
    {
    shopBtn2.innerText="done";
    } 
    else 
    {
    shopBtn2.innerText="Shop the Look";
    }   
}); 


const shopBtn3 = document.getElementById("shopBtn3");
shopBtn3.addEventListener("click", function ()
{
    if (shopBtn3.innerText==="Shop the Look")
    {
    shopBtn3.innerText="done";
    } 
    else 
    {
    shopBtn3.innerText="Shop the Look";
    }
});


const shopBtn4 = document.getElementById("shopBtn4");
shopBtn1.addEventListener("click", function () {
    if (shopBtn4.innerText==="Shop the Look") {
    shopBtn4.innerText="done";
    } else {
    shopBtn4.innerText="Shop the Look";
    }
});



/*view button*/
const viewBtn1 = document.getElementById("viewBtn1");
viewBtn1.addEventListener("click", function ()
{
    if (viewBtn1.innerText==="View")
    {
    viewBtn1.innerText="done"
    } 
    else 
    {
    viewBtn1.innerText="View";
    }
});


const viewBtn2 = document.getElementById("viewBtn2");
viewBtn2.addEventListener("click", function ()
{
    if (viewBtn2.innerText==="View")
    {
    viewBtn2.innerText="done";
    } else {
    viewBtn2.innerText="View";
    }
});
const viewBtn3 = document.getElementById("viewBtn3");
viewBtn3.addEventListener("click", function () 
{
    if (viewBtn3.innerText === "View")
    {
        viewBtn3.innerText = "done";
    } else {
        viewBtn3.innerText = "View";
    }
});


/*login button */
const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", function () {
    loginBtn.innerText = "Welcome ";
});

