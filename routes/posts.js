const express = require("express");
const router = express.Router();
const { data, saveData } = require("../dataStore");

// 愚痴を投稿
router.post("/post", (req, res) => {
  const { userId, content } = req.body;

  const newPost = { id: Date.now(), userId, content, createdAt: new Date() };
  data.posts.push(newPost);
  saveData();
  res.json({ message: "投稿完了", post: newPost });
});

// 愚痴の全取得
router.get("/posts", (req, res) => {
  res.json(data.posts);
});

module.exports = router;
