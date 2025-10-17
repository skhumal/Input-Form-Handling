// Select Elements
const form = document.getElementById("myForm");
const input = document.getElementById("userInput");
const display = document.getElementById("displayText");
const resetBtn = document.getElementById("resetBtn");

// Handle form submission
form.addEventListner("submit", (e) =>{
  e.preventDefault(); // prevent page reload
  const userText = input.value;
  display.textContent = `You typed: ${userText}`;
  input.value = ""; // Optional: Clear input after submit
})

// Handle reset button
resetBtn.addEventListener("click", () =>{
  input.value = ""; // clear input
  display.textContent = ""; //Clear displayed text 
});