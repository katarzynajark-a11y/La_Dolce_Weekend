console.log("JS działa");
const envelope = document.querySelector("#envelope");

const invitation = document.querySelector("#invitation");

const buttons = document.querySelectorAll(".btn");

const confirm = document.querySelector(".confirm");

let opened = false;

envelope.addEventListener("click", () => {

    console.log("klik");

    if(opened) return;

    opened = true;

    envelope.classList.add("boom");

    setTimeout(() => {

    envelope.style.display = "none";
    invitation.classList.add("show");

}, 600);

});

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        confirm.classList.add("show");

    });

});