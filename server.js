const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const { data, saveData } = require("./dataStore");

const app = express();

// 中間ウェア
app.use(bodyParser.json());
app.use(express.static("public"));

// ルート設定
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ユーザー登録（ユーザーIDとパスワード）
app.post("/auth/register", (req, res) => {
  const { userId, password } = req.body;

  // ユーザーIDがすでに存在するか確認
  const existingUser = data.users.find((user) => user.userId === userId);
  if (existingUser) {
    return res.status(400).json({ message: "そのユーザーIDは既に使用されています。" });
  }

  // 新しいユーザーを作成
  const newUser = { id: Date.now(), userId, password, points: 0 };
  data.users.push(newUser);
  saveData();
  res.json({ message: "登録完了", user: newUser });
});

// ユーザーログイン（ユーザーIDとパスワード）
app.post("/auth/login", (req, res) => {
  const { userId, password } = req.body;

  const user = data.users.find((user) => user.userId === userId && user.password === password);
  if (!user) {
    return res.status(400).json({ message: "ログイン失敗" });
  }

  res.json({ message: "ログイン成功", user });
});

// 愚痴を投稿
app.post("/posts/post", (req, res) => {
  const { userId, content } = req.body;

  // ユーザーが存在するか確認
  const user = data.users.find((user) => user.userId === userId);
  if (!user) {
    return res.status(400).json({ message: "ユーザーが見つかりません。" });
  }

  // 新しい投稿を作成
  const newPost = { id: Date.now(), userId, content, createdAt: new Date() };
  data.posts.push(newPost);
  saveData();
  res.json({ message: "投稿完了", post: newPost });
});

// 投稿一覧を取得
app.get("/posts", (req, res) => {
  res.json(data.posts);
});

// サーバー起動
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
