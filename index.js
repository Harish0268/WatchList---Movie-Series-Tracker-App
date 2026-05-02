let data = JSON.parse(localStorage.getItem("watchlist")) || [];

function saveData() {
  localStorage.setItem("watchlist", JSON.stringify(data));
}

// Modal
function openModal() {
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

// Add Item
function addItem() {
  let title = document.getElementById("title").value;
  let genre = document.getElementById("genre").value;
  let status = document.getElementById("status").value;

  if (title === "") {
    alert("Enter title");
    return;
  }

  data.push({ title, genre, status });

  saveData();
  displayItems();
  updateStats();
  closeModal();

  document.getElementById("title").value = "";
  document.getElementById("genre").value = "";
}

// Delete
function deleteItem(index) {
  data.splice(index, 1);
  saveData();
  displayItems();
  updateStats();
}

// Display Items
function displayItems() {
  let container = document.getElementById("movieList");
  container.innerHTML = "";

  data.forEach((item, index) => {

    container.innerHTML += `
      <div class="bg-surface-container rounded-lg p-4 flex justify-between items-center">

        <div>
          <h3 class="font-bold">${item.title}</h3>
          <p class="text-sm text-gray-400">${item.genre} | ${item.status}</p>
        </div>

        <button onclick="deleteItem(${index})"
          class="bg-red-600 px-3 py-1 rounded">
          Delete
        </button>

      </div>
    `;
  });
}

// Dashboard Stats
function updateStats() {
  let watching = data.filter(i => i.status === "Watching").length;
  let completed = data.filter(i => i.status === "Completed").length;
  let planned = data.filter(i => i.status === "Plan to Watch").length;

  let total = data.length || 1;

  document.querySelectorAll("h2").forEach(h => {
    if (h.innerText === "Watching")
      h.nextElementSibling.innerText = watching + " Movies";

    if (h.innerText === "Completed")
      h.nextElementSibling.innerText = completed + " Movies";

    if (h.innerText === "Plan to Watch")
      h.nextElementSibling.innerText = planned + " Movies";
  });
}

// Init
displayItems();
updateStats();

