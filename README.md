# 🧠 Adaptive CFA Level I Learning System

A closed-loop learning engine for CFA Level I candidates using active recall, spaced repetition (proper SM-2), and AI-driven error calibration.

---

## 🚀 1. Run Locally

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18 or higher)
*   NPM (v9 or higher)

### Setup & Run
1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Configure Environment**:
    Rename `.env.example` to `.env.local` and add your Firebase and Gemini details:
    ```bash
    cp .env.example .env.local
    ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Access the app at `http://localhost:3000`.

---

## 📱 2. Build the Android APK (Capacitor)

We use **Capacitor.js** to package the React web app into a high-performance native Android wrapper.

### Build Steps

1.  **Install Capacitor CLI & Core**:
    ```bash
    npm install @capacitor/core @capacitor/cli
    ```
2.  **Build the Production Assets**:
    ```bash
    npm run build
    ```
3.  **Initialize Capacitor Configuration**:
    ```bash
    npm run mobile:init
    ```
4.  **Add Android Platform Support**:
    ```bash
    npm install @capacitor/android
    ```
    ```bash
    npm run mobile:add-android
    ```
5.  **Sync Build Assets to Android Project**:
    ```bash
    npm run mobile:sync
    ```
6.  **Open in Android Studio & Compile APK**:
    ```bash
    npm run mobile:open
    ```
    *   Once Android Studio opens, select **Build > Build Bundle(s) / APK(s) > Build APK(s)** to export your `.apk`.

---

## 💻 3. Build Native Laptop Client (Tauri)

We use **Tauri** to build a lightweight, high-performance desktop application with native system integration.

### Prerequisites
*   [Rust Compiler](https://www.rust-lang.org/tools/install) installed on your system.

### Build Steps

1.  **Install Tauri Dependencies**:
    ```bash
    npm install -D @tauri-apps/cli @tauri-apps/api
    ```
2.  **Run in Desktop Development Mode**:
    ```bash
    npm run desktop:dev
    ```
3.  **Build Native Installer / Binary**:
    ```bash
    npm run desktop:build
    ```
    *   This will produce a standalone native binary / installer (e.g., `.deb`/`.AppImage` on Linux, `.msi`/`.exe` on Windows, or `.dmg` on macOS) inside `src-tauri/target/release/bundle/`.

---

## 📊 4. Database & Algorithms

*   **SM-2 Spaced Repetition**: Tracks active recall quality, repetition depth, and ease factor to calculate optimal next-review dates.
*   **Error Categorization**: Auto-categorizes mistakes into *Misreading*, *Conceptual Gap*, *Guessing*, or *Calculation Mistake* based on time taken and self-reported confidence.
*   **Seeding Guard**: Prevents redundant Firestore reads by verifying a local storage flag before seeding curriculum nodes.
