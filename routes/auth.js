const express = require("express");
const router = express.Router();
const { data, saveData } = require("../dataStore");
const { hashPassword, verifyPassword, issueToken, publicUser } = require("../authUtil");

// ユーザー登録
router.post("/register", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "メールアドレスとパスワードを入力してください。" });
  }

  // ユーザーが存在するか確認
  const existingUser = data.users.find((user) => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "そのメールアドレスは既に使用されています。" });
  }

  const newUser = { id: Date.now(), email, password: hashPassword(password), points: 0 };
  data.users.push(newUser);
  saveData();
  res.json({ message: "登録完了", user: publicUser(newUser), token: issueToken(email) });
});

// ログイン
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = data.users.find((user) => user.email === email);
  if (!user || !verifyPassword(password || "", user.password)) {
    return res.status(400).json({ message: "ログイン失敗" });
  }

  res.json({ message: "ログイン成功", user: publicUser(user), token: issueToken(email) });
});

module.exports = router;
