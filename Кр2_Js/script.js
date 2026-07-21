const usersList = document.getElementById("usersList");

fetch("https://jsonplaceholder.typicode.com/users")
.then(response => response.json())
.then(users => {
    users.forEach(user => {
        const userBlock = document.createElement("div");
        userBlock.classList.add("user-card");

        userBlock.innerHTML = `
        <p><strong>ID:</strong>${user.id}</p>
         <p><strong>Name:</strong>${user.name}</p>
         <a href="user-details.html?id=${user.id}">User details</a>
        `;

        usersList.appendChild(userBlock);
    })
})
.catch(error => {
    usersList.textContent = "Failed to load users";
    console.log(error);
});