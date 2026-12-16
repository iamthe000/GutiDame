// パスワードハッシュ化とトークン認証の共通ヘルパー。
// パスワードは平文で保存・照合しない。Node標準の crypto.scrypt を使う。
const crypto = require("crypto");

// 発行済みトークン: token -> userId（サーバー再起動で失効する）
const tokens = new Map();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (typeof stored !== "string" || !stored.startsWith("scrypt:")) {
    // 旧形式（平文）のパスワードは受け付けない。再登録が必要。
    return false;
  }
  const [, salt, hash] = stored.split(":");
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
}

function issueToken(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  tokens.set(token, userId);
  return token;
}

// Authorization: Bearer <token> を検証し、userId を返す。失敗時は null。
function authenticate(req) {
  const header = req.headers.authorization || "";
  const match = header.match(/^Bearer (.+)$/);
  if (!match) return null;
  return tokens.get(match[1]) || null;
}

// API応答用にパスワードを除いたユーザーオブジェクト
function publicUser(user) {
  const { password, ...rest } = user;
  return rest;
}

module.exports = { hashPassword, verifyPassword, issueToken, authenticate, publicUser };
