# Dev-detective
Dev Detective is a GitHub profile search web app built using HTML, CSS, and JavaScript. It fetches user data via the GitHub API and displays profile details, followers, and top 5 repositories. Features include dark mode, loading state, error handling, and responsive UI.
# 🔍 Dev Detective

Dev Detective is a modern GitHub profile search web application that allows users to explore GitHub accounts and their repositories in a clean, responsive, and interactive interface.

---

## 🚀 Features

- 🔎 Search any GitHub username  
- 👤 View profile details (avatar, name, bio, join date)  
- 📊 Display followers, following, and repository count  
- 📦 Fetch and display **Top 5 repositories**  
- 🌐 Clickable links to GitHub profile and projects  
- 🌙 Dark mode toggle  
- 🔄 Reset button to clear data  
- ⚠️ Error handling for invalid usernames  
- ⏳ Loading state for better user experience  

---

## 🛠️ Tech Stack

- **HTML5**  
- **CSS3** (CSS Variables for theming)  
- **JavaScript (ES6)**  
- **GitHub REST API**

---

## ⚙️ Concepts Used

- Fetch API  
- Asynchronous JavaScript  
- Promises  
- DOM Manipulation  
- State Management (Loading, Error, Success)  
- Endpoint Chaining (User → Repositories)  
- Data Formatting (ISO Date → Readable format)  

---

## 📡 API Used
https://api.github.com/users/{username}
## 🎯 Project Phases

### ✅ Phase 1 (MVP)
- Search functionality  
- API integration  
- Profile rendering  
- Loading & error handling  

### ✅ Phase 2 (Enhancements)
- Repository fetching  
- Top 5 repository display  
- Date formatting  
- UI improvements  
## 📁 Project Structure
Dev-Detective/
│── index.html
│── style.css
│── script.js
│── assets/

## 🧪 How It Works

1. Enter a GitHub username  
2. App sends a request using Fetch API  
3. Displays user profile data  
4. Fetches repositories using `repos_url`  
5. Renders top 5 repositories  
## 💡 Future Improvements

- Search using Enter key  
- Debouncing input  
- Smooth animations  
- Better mobile responsiveness  
⭐ If you like this project, consider giving it a star!
