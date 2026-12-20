const heading = document.querySelector("h1"); 
console.log(heading);
const button = document.querySelector("#change-btn");
console.log(button);
button.addEventListener("click", function() { 
    console.log("Button clicked");
    heading.style.color="red";
});
heading.addEventListener("click", function() {
     heading.style.color = "blue";
});