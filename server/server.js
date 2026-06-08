
const User = require("./models/User");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Post = require("./models/Post");
const app = express();

app.use(cors());
app.use(express.json());

// Server test route
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});
mongoose.connect( "mongodb://snehasaisri9_db_user:snehasaisri9%40@ac-bf4w3ca-shard-00-00.l2gq4bw.mongodb.net:27017,ac-bf4w3ca-shard-00-01.l2gq4bw.mongodb.net:27017,ac-bf4w3ca-shard-00-02.l2gq4bw.mongodb.net:27017/socialmedia?ssl=true&replicaSet=atlas-5g4rra-shard-0&authSource=admin&appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.post("/register", async (req, res) => {

    try {

        const user = new User({
            username: req.body.username,
            password: req.body.password
        });

        await user.save();

        res.json({
            message: "User registered successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

app.post("/login", async (req, res) => {

    const { username, password } = req.body;

    const user = await User.findOne({
        username,
        password
    });

    if(user) {
        res.json({
            success: true,
            message: "Login successful"
        });
    } else {
        res.json({
            success: false,
            message: "Invalid credentials"
        });
    }

});
app.post("/posts/:id/comment", async (req, res) => {

    const post = await Post.findById(req.params.id);

    if (!post.comments) {
        post.comments = [];
    }

    post.comments.push(req.body.comment);

    await post.save();

    res.json({
        message: "Comment added"
    });

});
app.post("/posts", async (req, res) => {

    console.log("POST RECEIVED:", req.body);

    const post = new Post({
        username: req.body.username,
        text: req.body.text,
        comments: [],
        likes: 0
    });

    await post.save();

    res.json({
        message: "Post created"
    });

});
app.get("/posts", async (req, res) => {

    let posts = await Post.find();

    posts = posts.map(post => {
        if (!post.comments) post.comments = [];
        return post;
    });

    res.json(posts);
});
app.post("/posts/:id/comment", async (req, res) => {

    const post = await Post.findById(req.params.id);

    if (!post.comments) {
        post.comments = [];
    }

    post.comments.push(req.body.comment);

    await post.save();

    res.json({
        message: "Comment added"
    });

});
app.post("/posts/:id/like", async (req, res) => {

    const post = await Post.findById(req.params.id);

    post.likes += 1;

    await post.save();

    res.json({
        message: "Liked"
    });

});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});