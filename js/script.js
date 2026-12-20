console.log("script pret");

const body = document.querySelector("body");
const bouton = document.querySelector(".btn-breson");

let modeBreson = false;

function basculer() {
  body.classList.toggle("breson");

  if (modeBreson === false) {
    modeBreson = true;
    bouton.textContent = "Mode clair";
  } else {
    modeBreson = false;
    bouton.textContent = "Mode breson";
  }
}

bouton.addEventListener("click", basculer);