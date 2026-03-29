document.addEventListener("DOMContentLoaded", function () {
  var currentUrl = window.location.href;
  var navLinks = document.querySelectorAll('#navbar li a');
  navLinks.forEach(function (link) {
    link.parentNode.classList.remove('active');
  });

  navLinks.forEach(function (link) {
    if (link.href === currentUrl || (link.parentNode.classList.contains('dropdown') && currentUrl.startsWith(link.href))) {
      link.parentNode.classList.add('active');
    }
  });
});


function buildNavbar() {

  return `
  <ul id="navbar">
            <li><a href="index.html">Početna</a></li>
            <li><a href="nacionalni-parkovi.html">Nacionalni parkovi</a></li>
            <li><a href="parkovi-prirode.html">Parkovi prirode</a></li>
  
            <li class="dropdown">
                <a href="javascript:void(0)" class="dropbtn">Zaštićene-vrste</a>
                <div class="dropdown-content">
                  <a href="zasticene-biljne-vrste.html">Zaštićene biljne vrste</a>
                  <a href="zasticene-zivotinjske-vrste.html">Zaštićene životinjske vrste</a>
                </div>
              </li>
  
            
            <li style="float:right"><a href="kontakt.html">Kontakt</a></li>
            <li style="float:right"><a href="o-nama.html">O nama</a></li>
            <li style="float:right"><a href="kviz.html">Kviz</a></li>
            </ul>
  `; 
}

var _header = `

<div id="header-div">
            <img src="../assets/img/miscelaneous/logo-pozadina.png" alt="logo" id="header-img">
            <h1 id="header">Zaštićeni prostori Hrvatske</h1>
        <p id="header-paragraph">- Zajedno stvaramo održivu budućnost, očuvajmo zaštićena područja Hrvatske! -</p>
        </div>

`;

var _footer = `

<div class="footer">
          <p style="text-align: center; position: relative; bottom: 12px;">"Copyright" @ 2023 
          <img src="../assets/img/miscelaneous/logo-pozadina-bw.png" alt="" style="position: relative; top: 10px; margin-left: 30px; margin-right: 30px; width: 25px;">
          Šimun Ćosić</p>
        </div>

`;

class CustomNavbar extends HTMLElement {
   connectedCallback() {
    this.innerHTML = buildNavbar();
   }
}

class CustomHeader extends HTMLElement {
    connectedCallback() {
     this.innerHTML = _header;
    }
 }

 class CustomFooter extends HTMLElement {
    connectedCallback() {
     this.innerHTML = _footer;
    }
 }
 
customElements.define("custom-navbar", CustomNavbar);

customElements.define("custom-header", CustomHeader);

customElements.define("custom-footer", CustomFooter);

