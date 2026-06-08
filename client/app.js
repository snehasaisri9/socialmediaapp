async function login() {

    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: user,
            password: pass
        })
    });

    const data = await response.json();

    if(data.success) {

        localStorage.setItem("user", user);

        alert(data.message);

        window.location.href = "feed.html";

    } else {

        alert(data.message);

    }
}
async function register() {

    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    try {

        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: user,
                password: pass
            })
        });

        console.log("Status:", response.status);

        const text = await response.text();

        console.log("Response:", text);

        alert(text);

    } catch (error) {

        console.error(error);
        alert("Error occurred");

    }
}

async function createPost() {

    let text = document.getElementById("postText").value;

    if(text === "") {
        alert("Write something!");
        return;
    }

    const username = localStorage.getItem("user");

    await fetch("http://localhost:5000/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            text
        })
    });

    document.getElementById("postText").value = "";

    loadPosts();
}

async function loadPosts() {

    const response = await fetch("http://localhost:5000/posts");
    const posts = await response.json();

    let container = document.getElementById("posts");

    container.innerHTML = "";

    posts.forEach((post) => {

        let commentsHTML = "";

        if (post.comments) {
            post.comments.forEach(comment => {
               commentsHTML += `<div class="comment">💬 ${comment}</div>`;
            });
        }

        container.innerHTML += `
            <div class="post">
                <h4>${post.username}</h4>
                <p>${post.text}</p>
             <button class="like-btn" onclick="likePost('${post._id}')">
    ❤️ (${post.likes})
</button>

                <input
                    type="text"
                    id="comment-${post._id}"
                    placeholder="Write a comment"
                >

                <button onclick="addComment('${post._id}')">
                    Comment
                </button>

                <div>
                    ${commentsHTML}
                </div>
            </div>
        `;
    });
}
async function likePost(postId) {

    await fetch(
        `http://localhost:5000/posts/${postId}/like`,
        {
            method: "POST"
        }
    );

    loadPosts();
}
async function addComment(postId) {

    let commentText =
        document.getElementById(`comment-${postId}`).value;

    if(commentText === "") return;

    await fetch(
        `http://localhost:5000/posts/${postId}/comment`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                comment: commentText
            })
        }
    );

    loadPosts();
}

async function loadProfile() {

    const username = localStorage.getItem("user");

    document.getElementById("username").innerText = username;

    const response = await fetch("http://localhost:5000/posts");
    const posts = await response.json();

    let container = document.getElementById("myPosts");

    container.innerHTML = "";

    posts
        .filter(post => post.username === username)
        .forEach(post => {

            container.innerHTML += `
                <div class="post">
                    <p>${post.text}</p>
                    <p>❤️ ${post.likes}</p>
                </div>
            `;
        });
}

function logout() {
    window.location.href = "index.html";
}

// auto load profile page
window.addEventListener("DOMContentLoaded", () => {

    if (window.location.pathname.includes("feed.html")) {
        loadPosts();
    }

    if (window.location.pathname.includes("profile.html")) {
        loadProfile();
    }

});
