import express from "express";
import bodyParser from "body-parser";
import { Pool } from "pg";

const app = express();
const port = 3000;


const pool = new Pool({
  user: "postgres",   
  host: "localhost",
  database: "surveydb",
  password: "Rakesh531", 
  port: 5432
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", async (req, res) => {
  const { name, email, feedback, rating } = req.body;
  try {
    await pool.query(
      "INSERT INTO survey_responses (name, email, feedback, rating) VALUES ($1, $2, $3, $4)",
      [name, email, feedback, rating]
    );
    res.render("success", { name });
  } catch (err) {
    console.error(err);
    res.send("Error saving data");
  }
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
