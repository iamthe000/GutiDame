const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "data.json");

// 初期データ
let data = { users: [], posts: [] };

// JSONファイルの読み込み
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
} else {
  data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
}

// データ保存関数
const saveData = () => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// データのエクスポート
module.exports = { data, saveData };
