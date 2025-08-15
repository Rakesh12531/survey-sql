# 📝✨ Survey Feedback App  
A modern, full-stack **Survey Feedback App** built with **Node.js**, **Express.js**, **PostgreSQL**, and **EJS**.  
Easily collect, store, and review user feedback through beautiful forms and reliable database integration — ideal for learning backend form handling, templating, and database operations.  

![Node.js](https://img.shields.io/badge/Node.js-%23339933.svg?style=for-the-badge&logo=node-dot-js&logoColor=white)  
![Express.js](https://img.shields.io/badge/Express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=white)  
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)  
![EJS](https://img.shields.io/badge/EJS-Template-green?style=for-the-badge)  
![Open Source](https://img.shields.io/badge/Open%20Source-%23FFDF00.svg?style=for-the-badge&logo=github&logoColor=black)  
![Made with Love](https://img.shields.io/badge/Made%20with-Love-%23ff69b4?style=for-the-badge)  
![For Students!](https://img.shields.io/badge/For%20Students-%2300c4cc?style=for-the-badge)  
---

<!-- START OF TABLE OF CONTENTS -->
## 📑 Table of Contents  
- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Usage](#installation--usage)
- [API Endpoints](#api-endpoints)
- [GitHub Stats & Badges](#github-stats--badges)
- [Fun Extras](#fun-extras)
- [Contact](#contact)
---

## 🎥🔥 Demo  
[![Watch the video](https://img.youtube.com/vi/TV8yhPXUOS0/maxresdefault.jpg)](https://youtu.be/TV8yhPXUOS0)  
Or click 👉 [Demo on YouTube!](https://youtu.be/TV8yhPXUOS0)  
---

## 🚀✨ Features  
- 📋 **Feedback Form** – Collect user feedback with name, email, and rating
- 💾 **Database Storage** – Store responses securely in PostgreSQL
- 🖼️ **EJS Templates** – Render clean, modern pages and feedback confirmation
- ⚡ **Express Server** – Fast, easy routing and endpoint handling
- 🧾 **RESTful Structure** – Clean API for form submissions
- 🟢 **Live Demo** – Try it out via the provided YouTube walkthrough!
- 🎓 **Beginner-Friendly** – Easy to learn & modify for college or personal projects
---

## 🛠️ Tech Stack  
| Tech           | Description                           |
|----------------|--------------------------------------|
| 💻 Node.js     | JavaScript runtime                    |
| ⚡ Express.js  | Web framework                         |
| 🟦 PostgreSQL  | Relational database                   |
| 🌿 EJS         | Templating engine for views           |
| 🔗 Body-Parser | Middleware for parsing form data      |

---

## 📂 Project Structure  
<pre>
📦 <b>survey-sql</b>
 ┣ 📜 <b>server.js</b>         # Main application file  
 ┣ 📜 <b>package.json</b>      # Metadata and dependencies  
 ┣ 📂 <b>views/</b>            # EJS template files  
 ┣ 📂 <b>public/</b>           # Static assets (CSS, JS)  
 ┗ 📂 <b>routes/</b>           # (optional) Route organization  
</pre>
---

## ⚡ Installation & Usage  
1️⃣ **Clone repository**  
```
git clone https://github.com/Rakesh12531/survey-sql.git
cd survey-sql
```

2️⃣ **Install dependencies**  
```
npm install
```

3️⃣ **Set up PostgreSQL database**  
- Create a database named `surveydb`
- Create a table:
```
CREATE TABLE survey_responses (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  feedback TEXT,
  rating INTEGER
);
```

4️⃣ **Run the server**  
```
node server.js
```

5️⃣ **Access the app**  
```
Server runs at: http://localhost:3000
```

---

## 📌 API Endpoints  
| Method | Endpoint        | Description                          | Example Request                   |
|--------|----------------|--------------------------------------|-----------------------------------|
| GET    | `/`            | Landing page, shows feedback form    | `/`                               |
| POST   | `/submit`      | Handle feedback submission, store it | `/submit` (form POST)             |

💬 **Example Response on submission:**  
Renders a success page with user's name.  
If error, displays "Error saving data."

---

## 🏅 GitHub Stats & Badges  
![Contributions welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-blue.svg?style=flat-square)
![Student Hackathon](https://img.shields.io/badge/Hackathon%20Ready-🏆-yellow?style=flat-square)

<!-- GITHUB PROFILE STATS (Dynamic) -->
![Your Github Stats](https://github-readme-stats.vercel.app/api?username=Rakesh12531&show_icons=true&hide_title=true&include_all_commits=true&count_private=true&theme=radical)
![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=Rakesh12531&layout=compact&theme=radical)
---

## 🧑‍🎓 Fun Extras  
💡 *Fully customize your feedback questions for any use case!*  
🧩 *Extend with more form fields, email notifications, or dashboard analytics!*  
🎲 *Perfect for clubs, events, hackathons and college demos!*  
🔗 *Find more tutorials at my GitHub below!*  
---

## 📧 Contact  
👨‍💻 **Rakesh Raj S.**  
🌐 [GitHub](https://github.com/Rakesh12531) | 💼 LinkedIn | 📩 Email

---

🌟 **Drop a star if you like it, remix and share with your friends!**

---

<!-- 
Pro README Tricks:
- Table of contents for easy jump navigation
- Dynamic badges and stats (contribution, last commit, language)
- Tech stack in table for clarity
- API endpoints in clean Markdown table
- "Fun Extras" for personality
- Contact block with icons
-->
```
