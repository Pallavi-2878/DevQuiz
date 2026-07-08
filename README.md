# DevQuiz – Modern Coding & Computer Science Quiz App

DevQuiz is a premium, fully responsive React-based Quiz Application designed to test coding proficiency in programming languages and general computer science trivia. 

## 🚀 Features

*   **Premium Visuals & Theme States**: Stunning dark and light mode designs utilizing smooth transitions, glassmorphic layout cards, animated SVG countdown timers, and responsive grids.
*   **16 Programming & CS Topics**: Specifically tailored quizzes for **Java, Python, C, C++, HTML, CSS, JavaScript, React, SQL, DBMS, Operating System, Computer Networks, OOP, DSA, Aptitude, and Logical Reasoning** with Easy, Medium, Hard difficulty configurations.
*   **Interactive Game Board**:
    *   **15-second time trial** per question with a color-coded countdown circle (shrinks and changes color as time runs out).
    *   **Instant correctness feedback** (emerald green for correct, crimson red for wrong) highlighting incorrect choices.
    *   **Progress bar tracker** showing completion percentage.
    *   Full support for **Skip**, **Next**, and **Previous** navigation controls.
*   **Results & Analysis Views**: Detailed statistics summary page highlighting percentage scores, count indicators for correct/wrong/skipped questions, and customized performance feedback messages.
*   **Certificate & PDF Generation**: Generates clean, printable achievement certificates natively using `window.print()` formatting directly to PDF.
*   **Quiz History Console**: Comprehensive offline scorecard tracker supporting:
    *   Searching quiz attempts by subject.
    *   Filtering logs by difficulty.
    *   Sorting by latest date or highest percentage.
    *   Deleting individual attempts or clearing the entire log history.
    *   Detailed statistics tracking highest, lowest, average scores, and total game plays.
*   **User Profiles & Customization**: Set avatar emojis ("💻", "🚀", "🎓", "👾", "🧠", "🔥"), toggle interface theme modes, and view global performance benchmarks.
*   **Protected Routing**: Client-side authentication routing guards protecting access to dashboard, profile, and quiz interfaces.

---

## 🛠️ Technology Stack

1.  **Frontend Core**: React (Vite), HTML5, Vanilla CSS3 (Custom design system tokens).
2.  **State Management & Persistence**: React State, Browser `localStorage` (Auth users & Stats), `sessionStorage` (Active session).
3.  **Routing**: React Router v6.
4.  **Network Requests**: Axios.

---

## 📂 Folder Structure

```text
├── public/                 # Static assets
├── src/
│   ├── assets/             # Assets and logos
│   ├── components/         # Reusable React UI Components
│   │   ├── Dashboard.jsx   # Main user welcoming panel
│   │   ├── LandingPage.jsx # Hero landing & feature details
│   │   ├── Login.jsx       # Login validation form
│   │   ├── Navbar.jsx      # Navigation header & Theme toggle
│   │   ├── ProfilePage.jsx # Performance metrics & quiz history
│   │   ├── QuizPage.jsx    # Interactive 15s timer gameplay
│   │   ├── ResultPage.jsx  # Analytics summary & score ring
│   │   ├── ReviewPage.jsx  # Option breakdown review list
│   │   ├── SignUp.jsx      # Registration form
│   │   └── ToastContainer.jsx # Global alert card list
│   ├── data/
│   │   └── quizQuestions.js # Programming curated database
│   ├── pages/
│   │   ├── AboutPage.jsx   # Project credits and stack
│   │   ├── CategoriesPage.jsx # Category selector panel
│   │   └── HistoryPage.jsx  # Stats, search and score tables
│   ├── utils/
│   │   └── toast.js        # Global Toast Event Dispatcher
│   ├── App.jsx             # Top-level Routing, Theme & Session manager
│   ├── index.css           # CSS design tokens & animations
│   └── main.jsx            # Rendering entry point
```

---

## ⚙️ Local Setup & Run Instructions

### Prerequisites
Make sure you have Node.js installed (recommended version 18+).

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### Step 3: Build for Production
```bash
npm run build
```
This generates optimized static files inside the `dist` folder ready to be deployed.
