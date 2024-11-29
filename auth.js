const express = require("express");
const router = express.Router();
const { data, saveData } = require("../dataStore");

// ユーザー登録
router.post("/register", (req, res) => {
  const { email, password } = req.body;

  // ユーザーが存在するか確認
  const existingUser = data.users.find((user) => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "そのメールアドレスは既に使用されています。" });
  }

  const newUser = { id: Date.now(), email, password, points: 0 };
  data.users.push(newUser);
  saveData();
  res.json({ message: "登録完了", user: newUser });
});

// ログイン
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = data.users.find((user) => user.email === email && user.password === password);
  if (!user) {
    return res.status(400).json({ message: "ログイン失敗" });
  }

  res.json({ message: "ログイン成功", user });
});

module.exports = router;
