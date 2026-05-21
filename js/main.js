// ====== Btn Show Time =======
var btnDateNow = document.getElementById("btnDateNow");
// ====== P Taq Container Time =======
var time = document.getElementById("time");

function showDate (){
    time.innerHTML = Date();
}


var btnLamp = document.getElementById("btnLamp");
var myImage = document.getElementById("myImage");


var srcOn = "img/pic_bulbon.gif";
var srcOff = "img/pic_bulboff.gif";

function changeLight() {
        
    btnLamp.classList.toggle("btn-warning");

    if (myImage.src.includes("bulbon")) {
        myImage.src = srcOff;
        btnLamp.innerHTML = "Turn On"
    } else {
        myImage.src = srcOn;      
        btnLamp.innerHTML = "Turn Off"
    }
}