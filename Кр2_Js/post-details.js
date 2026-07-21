const postDetails = document.getElementById("postDetails");
const commentsList = document.getElementById("commentsList");
const params = new URLSearchParams(window.location.search);
const postId = params.get("postId");

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
.then(response => response.json())
.then(post => {
    postDetails.innerHTML = ` 
    <p>ID: ${post.id}</p>
    <p>User ID: ${post.userId}</p>
    <h2>${post.title}</h2>
    <p>${post.body}</p>
`;
});

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
.then(response => response.json())
    .then(comments => {
        comments.forEach(comment => {
            const commentBlock = document.createElement("div");
            commentBlock.className = "comment-card";
            commentBlock.innerHTML = ` 
            <h3>${comment.name}</h3>
            <p>Email: ${comment.email}</p>
            <p>${comment.body}</p>`;
            commentsList.appendChild(commentBlock);
        });
    });
