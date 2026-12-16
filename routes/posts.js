const express = require("express");
const router = express.Router();
const { data, saveData } = require("../dataStore");
const { authenticate } = require("../authUtil");

// 愚痴を投稿（要トークン認証）
router.post("/post", (req, res) => {
  const userId = authenticate(req);
  if (!userId) {
    return res.status(401).json({ message: "ログインが必要です。" });
  }
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ message: "投稿内容を入力してください。" });
  }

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
