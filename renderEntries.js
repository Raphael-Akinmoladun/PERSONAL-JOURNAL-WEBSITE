// renderEntries.js
import { getEntries } from "./journalManager.js";

export function render() {
  const listDiv = document.getElementById("entries-list");
  const entries = getEntries();

  // Clear the container but preserve the static entries
  const staticEntries = document.querySelectorAll('.entry-card:not(#entries-list)');
  listDiv.innerHTML = "";
  
  // Add static entries first
  staticEntries.forEach(entry => {
    listDiv.parentNode.insertBefore(entry.cloneNode(true), listDiv);
  });

  if (entries.length === 0) {
    listDiv.innerHTML = "<p>No entries yet. Click 'New Entry' to add one.</p>";
  } else {
    entries.forEach((entry) => {
      const entryCard = document.createElement("div");
      entryCard.className = "entry-card";
      entryCard.innerHTML = `
        <span class="date poppins">${entry.date}</span>
        <h3 class="outfit">${entry.title}</h3>
        <p class="content poppins" style="display: none;">${entry.content}</p>
      `;
      
      // toggle content on click
      entryCard.addEventListener("click", () => {
        const content = entryCard.querySelector(".content");
        if (content.style.display === "none") {
          content.style.display = "block";
        } else {
          content.style.display = "none";
        }
      });

      listDiv.appendChild(entryCard);
    });
  }
}

// Add click functionality to static entries
function setupStaticEntries() {
  const staticEntries = document.querySelectorAll('.entry-card:not(#entries-list)');
  staticEntries.forEach(entry => {
    // Create content placeholder if it doesn't exist
    if (!entry.querySelector('.content')) {
      const content = document.createElement("p");
      content.className = "content poppins";
      content.style.display = "none";
      content.textContent = "This is sample content for demonstration. Create your own entries to store real content.";
      entry.appendChild(content);
    }
    
    entry.addEventListener("click", () => {
      const content = entry.querySelector(".content");
      if (content.style.display === "none") {
        content.style.display = "block";
      } else {
        content.style.display = "none";
      }
    });
  });
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  render();
  setupStaticEntries();
});