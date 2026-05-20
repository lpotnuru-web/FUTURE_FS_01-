const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB CONNECTION
const db = mysql.createConnection({
  host: "localhost",          // change after deploy
  user: "root",
  password: "Roshini@123",
  database: "crm"
});

db.connect((err) => {
  if (err) {
    console.log("❌ DB ERROR:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server running");
});

// INSERT LEAD
app.post("/leads", (req, res) => {
  console.log("API HIT 🔥", req.body);

  const { name, phone, email, message } = req.body;

  const sql = "INSERT INTO leads (name, phone, email, message) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, phone, email, message], (err, result) => {
    if (err) {
      console.log("❌ INSERT ERROR:", err);
      res.send("Error saving data");
    } else {
      console.log("✅ Data Inserted");
      res.send("Lead saved successfully");
    }
  });
});

// GET ALL LEADS
app.get("/leads", (req, res) => {
  db.query("SELECT * FROM leads", (err, result) => {
    if (err) {
      console.log("❌ FETCH ERROR:", err);
      res.send("Error fetching data");
    } else {
      res.json(result);
    }
  });
});

// UPDATE LEAD
app.put("/leads/:id", (req, res) => {
  const { status, notes } = req.body;

  const sql = "UPDATE leads SET status=?, notes=? WHERE id=?";

  db.query(sql, [status, notes, req.params.id], (err) => {
    if (err) {
      console.log("❌ UPDATE ERROR:", err);
      res.send("Error updating");
    } else {
      res.send("Updated successfully");
    }
  });
});

// PORT (VERY IMPORTANT FOR DEPLOY)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});