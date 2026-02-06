# 📝 Task 3 - Simple Blog App (Local Storage)

A simple client-side blog application that allows users to create, view, and delete blog posts.  
All blog data is stored persistently using the browser’s **Local Storage**, without any backend.

---

## 📌 Objective

To develop a basic blog application that demonstrates:
- User interface creation
- CRUD operations (Create, Read, Delete)
- Client-side data persistence using Local Storage

---

## Live Demo
https://vishrudha18.github.io/Saiket-Task-3-Simple-Blog-App/

## ✨ Features

- Create blog posts with title and content
- View all saved blog posts
- Delete individual blog posts
- Data persists even after page refresh
- Clean and light-themed UI

---

## 🛠️ Technologies Used

- **HTML5** – Structure  
- **CSS3** – Styling (Light Theme)  
- **JavaScript (ES6)** – Functionality & Local Storage  

---

## 📁 Project Structure
TASK 3/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore

---

## ⚙️ How It Works

1. User enters a blog title and content.
2. On clicking **Add Post**, the blog is:
   - Stored in Local Storage as an array of objects
   - Displayed instantly on the UI
3. Posts remain available even after refreshing the page.
4. Users can delete any post, which updates Local Storage automatically.

---

## 💾 Local Storage Structure

Blog posts are stored in Local Storage as:

[
  {
    "id": 1700000000000,
    "title": "Sample Blog",
    "content": "This is a sample blog post."
  }
]

## ▶️ How to Run the Project

1.Clone the repository:
git clone https://github.com/Vishrudha18/Saiket-Task-3-Simple-Blog-App.git


2.Open index.html in any modern web browser OR use Live Server in VSCode.

---

## Output

<img width="1919" height="1014" alt="Image" src="https://github.com/user-attachments/assets/b9e81119-a510-4170-9e08-81e67b265978" />

<img width="1919" height="1016" alt="Image" src="https://github.com/user-attachments/assets/56952c7f-c0db-4f38-b869-697263ca4f74" />

---

## 🧪 Testing Checklist

- Add a new blog post
- Refresh the page → post persists
- Delete a blog post
- Refresh again → deleted post is removed
- Validate empty input handling

---

## 📄 License

This project is open-source and available for learning and educational purposes.


