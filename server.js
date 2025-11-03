const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 📦 تحديد مسار قاعدة البيانات
const dbPath = path.join(__dirname, "news.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("❌ DB open error:", err);
  else console.log("✅ Database connected");
});

// 🧱 إنشاء الجداول إذا ما موجودة
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS news (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      content TEXT,
      date TEXT,
      image TEXT,
      pdf TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    )
  `);

  // ✳️ إنشاء حساب إدمن افتراضي (مرة وحدة فقط)
  const defaultUser = "zahraa";
  const defaultPass = "12345"; // ممكن تغيّرينها بعدين
  const saltRounds = 10;

  db.get("SELECT * FROM users WHERE username = ?", [defaultUser], (err, row) => {
    if (!row) {
      bcrypt.hash(defaultPass, saltRounds, (err, hash) => {
        db.run("INSERT INTO users (username, password) VALUES (?, ?)", [defaultUser, hash]);
        console.log("👑 Admin account created: user =", defaultUser);
      });
    }
  });
});

// 🖼️ إعداد رفع الملفات
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "uploads");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// 🔐 تسجيل الدخول
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  db.get("SELECT * FROM users WHERE username = ?", [username], (err, row) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    if (!row) return res.status(401).json({ success: false, message: "اسم المستخدم غير صحيح" });

    bcrypt.compare(password, row.password, (err, match) => {
      if (match) res.json({ success: true });
      else res.status(401).json({ success: false, message: "كلمة المرور غير صحيحة" });
    });
  });
});

// 📰 جلب كل الأخبار
app.get("/api/news", (req, res) => {
  db.all("SELECT * FROM news ORDER BY id DESC", (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// ➕ إضافة خبر جديد
app.post("/api/news", upload.fields([{ name: "image" }, { name: "pdf" }]), (req, res) => {
  const { title, content, date } = req.body;
  const image = req.files["image"] ? req.files["image"][0].filename : null;
  const pdf = req.files["pdf"] ? req.files["pdf"][0].filename : null;

  db.run(
    "INSERT INTO news (title, content, date, image, pdf) VALUES (?, ?, ?, ?, ?)",
    [title, content, date, image, pdf],
    (err) => {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ success: true });
    }
  );
});

// 🌐 عند النشر على Render أو مشابه
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
