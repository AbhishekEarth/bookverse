# BookVerse - Book Search & Reading Tracker

A lightweight full-stack book tracking web application featuring a modern, premium dark-themed UI. The app connects to the public Google Books API for searching catalog volumes and stores user reading histories, favorite lists, ratings, and progress metrics **in-memory** on a stateless Spring Boot backend.

## 🚀 Key Features

* **Book Search**: Query millions of volumes by title, author, or keyword. Results match against your current library to display tracking badges ("Reading", "Completed", etc.) in real time.
* **Reading Progress Log**: Adjust reading statuses, log current/total page updates using an interactive range slider, and track your visual completion percentage.
* **Favorites**: Quick-toggle heart icon on book cards to handpick your top-rated reads.
* **Annotations & Reviews**: Star-rate (1-5) completed books and write annotations or reviews.
* **Authentication**: Stateless bearer token login/register system.

---

## 🛠️ Project Structure

* `/backend` - Java Spring Boot REST API
* `/frontend` - React + Vite + TypeScript Single Page Application (SPA)

---

## 💻 Running the Project Locally

### Prerequisites
* **Java**: JDK 17 or higher (JDK 21/22 recommended)
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher

---

### 1. Start the Java Spring Boot Backend

The backend will run on port `8080`.

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Run the application using the local Maven build tool:
   * **Windows (PowerShell)**:
     ```powershell
     ..\maven\bin\mvn.cmd spring-boot:run
     ```
   * **Windows (CMD)**:
     ```cmd
     ..\maven\bin\mvn spring-boot:run
     ```
   * **macOS / Linux** (if you have Maven installed globally):
     ```bash
     mvn spring-boot:run
     ```

---

### 2. Start the React Frontend

The frontend dev server will run on `http://localhost:5173`.

1. Open a second terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to: **[http://localhost:5173](http://localhost:5173)**

---

## 🔑 Test Credentials

You can sign up directly through the registration form, or use the pre-configured in-memory testing account:
* **Username**: `user`
* **Password**: `password`
