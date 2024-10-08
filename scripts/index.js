document.addEventListener("DOMContentLoaded", function () {
  var phoneElement = document.getElementById("phone");

  function showPhone() {
    phoneElement.style.visibility = "visible";
    phoneElement.style.width = "600px";

    setTimeout(function () {
      phoneElement.style.visibility = "hidden";
      phoneElement.style.width = "0";
    }, 5000);
  }

  var callButton = document.getElementById("call");
  callButton.addEventListener("click", showPhone);

  callButton.addEventListener("click", function () {
    var audio = new Audio("../assets/ring.mp3");
    audio.play();
  });
});

var audio = new Audio("../assets/windows-error.mp3");
audio.play();

setInterval(function () {
  showPopUp();
}, 15000);
setInterval(function () {
  showPopUp2();
}, 23000);
setInterval(function () {
  showPopUp3();
}, 29000);

function showPopUp() {
  var audio = new Audio("../assets/windows-7-error.mp3");
  audio.play();
  alert("Hello i am the virus 👁️👁️");
}

function showPopUp2() {
  var audio = new Audio("../assets/windows-7-error.mp3");
  audio.play();
  alert("I have sent all your data to india main data center");
}

function showPopUp3() {
  var audio = new Audio("../assets/windows-7-error.mp3");
  audio.play();
  alert("Virus has now encrypted your data ⚠️");
}
