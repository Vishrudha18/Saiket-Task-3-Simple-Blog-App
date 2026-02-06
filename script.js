function getPosts() {
    return JSON.parse(localStorage.getItem("posts")) || [];
}

function savePosts(posts) {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function addPost() {
    const titleInput = document.getElementById("title");
    const contentInput = document.getElementById("content");

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (title === "" || content === "") {
        alert("Please enter both title and content.");
        return;
    }

    const posts = getPosts();

    const newPost = {
        id: Date.now(),
        title: title,
        content: content
    };

    posts.push(newPost);
    savePosts(posts);

    titleInput.value = "";
    contentInput.value = "";

    displayPosts();
}

function displayPosts() {
    const posts = getPosts();
    const postsContainer = document.getElementById("posts");

    postsContainer.innerHTML = "";

    if (posts.length === 0) {
        postsContainer.innerHTML = "<p>No blog posts yet.</p>";
        return;
    }

    posts.forEach(post => {
        const postDiv = document.createElement("div");
        postDiv.className = "post";

        postDiv.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button onclick="deletePost(${post.id})">Delete</button>
        `;

        postsContainer.appendChild(postDiv);
    });
}

function deletePost(id) {
    let posts = getPosts();
    posts = posts.filter(post => post.id !== id);
    savePosts(posts);
    displayPosts();
}

document.addEventListener("DOMContentLoaded", displayPosts);
