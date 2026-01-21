let display=document.querySelector("#display")

let keys=document.querySelector("#keys")

let calc=document.querySelector("#calculator")

let clear=document.querySelector("#clear")

let answer=document.querySelector("#answer")

function clickTo(input){
    display.value+=input
}

function clearDisp(){
    display.value=""
}

function questAnswer(){
    display.value= eval(display.value)
}