const userDetails = document.getElementById("userDetails");
const postList = document.getElementById("posts-list");
const params = new URLSearchParams(window.location.search);
const userId = params.get("id");
const loadPostsButton = document.getElementById("loadPostsButton");

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
.then(response => response.json())
.then(user => {
    userDetails.innerHTML = `
    <h2>${user.name}</h2>
    <p>Email: ${user.email}</p>
    <p>Phone: ${user.phone}</p>
    <p>Website: ${user.website}</p>
    `;
})

loadPostsButton.addEventListener('click', () => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
        .then(response => response.json())
        .then(posts => {
            posts.forEach(post => {
                const postBlock = document.createElement("div");
                postBlock.innerHTML = `
        <h3>${post.title}</h3>
        <a href="post-details.html?postId=${post.id}">View details</a>
`;
                postList.appendChild(postBlock);
            });
        });
})