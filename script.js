// Get elements
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelModal");

// Open modal
openBtn.addEventListener("click", () => {
	modal.style.display = "flex";
});

// Close modal (x button)
closeBtn.addEventListener("click", () => {
	modal.style.display = "none";
});

// Close modal (click outside box)
window.addEventListener("click", (e) => {
	if (e.target === modal) {
		modal.style.display = "none";
	}
});

// Cancel entry (click cancel)
window.addEventListener("click", (e) => {
	if (e.target === cancelModal) {
		modal.style.display = "none";
	}
});