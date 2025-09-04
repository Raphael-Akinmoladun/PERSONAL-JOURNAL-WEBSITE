// journalManager.js

// Fetch all entries from localStorage
export function getEntries() {
  return JSON.parse(localStorage.getItem("journalEntries")) || [];
}

// Save a new entry
export function saveEntry(entry) {
  const entries = getEntries();
  entries.push(entry);
  localStorage.setItem("journalEntries", JSON.stringify(entries));
}

// Handle modal form submission
const entryForm = document.getElementById("entryForm");
if (entryForm) {
  entryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("entryTitle").value.trim();
    const content = document.getElementById("entryContent").value.trim();

    // Validation
    if (!title || !content) {
      alert("Both title and content are required!");
      return;
    }

    const newEntry = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleString(), // include time
    };

    saveEntry(newEntry);

    // Close modal after save
    document.getElementById("modal").style.display = "none";
    window.location.reload();
    
    // Refresh entry list
    import("./renderEntries.js").then(module => module.render());
  });
}
