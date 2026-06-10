
// --------------------------------------------------------------------------------

// 1. Data/State - Mimicking a real API response
const usersData = [
    { id: 1, name: "Anish chand", status: "Stranger", img: "./img.png" },
    { id: 2, name: "Brendan Eich", status: "Stranger", img: "./img2.png" },
// 
];

const container = document.getElementById("friends-container");

// 2. Dynamic Element Creation Function
function renderUsers() {
    container.innerHTML = ""; // Clear existing content

    usersData.forEach(user => {
        // Create card element
        const card = document.createElement("div");
        card.className = "user-card";
        
        // Use data attributes to store ID for event delegation
        card.dataset.userId = user.id; 

        card.innerHTML = `
            <img src="${user.img}" alt="${user.name}">
            <h2>${user.name}</h3>
            <p class="status status-stranger">${user.status}</p>
            <button class="btn-toggle-friend">Add Friend</button>
        `;
        
        container.appendChild(card);
    });
}

// 3. Event Delegation (Single listener for the entire container)
container.addEventListener("click", (event) => {
    // Check if the clicked element is our button
    if (event.target.classList.contains("btn-toggle-friend")) {
        const button = event.target;
        const card = button.closest(".user-card");   //  Find the closest card parent card element
        const statusText = card.querySelector(".status");
        
        // Toggle Logic & Class Manipulation
        if (button.textContent === "Add Friend") {
            button.textContent = "Remove Friend";
            button.classList.add("is-friend");
            
            statusText.textContent = "Friend Added";
            statusText.classList.replace("status-stranger", "status-friend");
        } else {
            button.textContent = "Add Friend";
            button.classList.remove("is-friend");
            
            statusText.textContent = "Stranger";
            statusText.classList.replace("status-friend", "status-stranger");
        }
    }
});

// Initial Render
renderUsers();

