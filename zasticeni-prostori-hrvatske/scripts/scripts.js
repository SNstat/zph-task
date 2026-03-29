window.onscroll = function() {
    myFunction();
};


var counterNP = 1;
var navbar = document.getElementById("navbar");
var sticky = navbar.offsetTop;

function myFunction() {
  if (window.pageYOffset >= sticky) {
    navbar.classList.add("sticky")
  } else {
    navbar.classList.remove("sticky");
  }
}

var a = document.querySelectorAll(".navbar a");

for (var i = 0, length = a.length; i < length; i++) {
    a[i].onclick = function() {
    var b = document.querySelector(".navbar a.active");
    if (b) b.classList.remove("active");
    this.parentNode.classList.add('active');
    };
}