const textElement = document.getElementById("text");
const message = "Welcome";
let index = 0;

function typeText() {
  if (index < message.length) {
    textElement.textContent += message.charAt(index);
    index++;
    setTimeout(typeText, 150); 
  }
}

window.onload = typeText; 


document.getElementById("button").addEventListener("click", function() {
  window.location.href = "HomePage.html";
});

