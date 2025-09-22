import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];
let extensions = ['.com', '.net', '.us', '.io'];

window.onload = function() {
  // Get the container from the HTML
  const domainList = document.getElementById("domain-list");

  // Generate domain names
  for (let p of pronoun) {
    for (let a of adj) {
      for (let n of noun) {
        for (let e of extensions) {
          let domain = p + a + n + e;

          // Create a paragraph element for each domain
          let domainItem = document.createElement("p");
          domainItem.textContent = domain;

          // Add it to the container
          domainList.appendChild(domainItem);
        }
      }
    }
  }
};
