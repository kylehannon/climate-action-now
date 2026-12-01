
function validateForm(){
	const email = document.getElementById("email").value;
	const emailErr = document.getElementById("email-error");
	emailErr.textContent = "";
	
	let isValid = true;  //flag for a valid form
	
		if(email === "" || !email.includes("@") || !email.includes(".")  ){
		emailErr.textContent = "Invalid email";
		isValid = false;
	}
	
	
	if(isValid){
		alert("Form submitted, thanks");
		return true;
	}else{
		return false;
	}

}
// Get every filter button and every card on the page
const filterButtons = document.querySelectorAll(".buttons button");
const cards = document.querySelectorAll(".card");

// Loop through the buttons and listen for a click on each one
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    // The text on the clicked button, e.g. "news"
    const filter = button.textContent.trim().toLowerCase();

    // Loop through every card and decide whether to show or hide it
    cards.forEach(function (card) {

      // The text of this card's h2, in the same format
      const title = card.querySelector(".card-title").textContent.trim().toLowerCase();

      // The column div around the card (hiding this leaves no gap)
      const column = card.parentElement;

      if (filter === "all" || title === filter) {
        // "All" button, or the h2 matches the button: show the card
        column.style.display = "";
      } else {
        // Otherwise hide the card
        column.style.display = "none";
      }
    });
  });
});