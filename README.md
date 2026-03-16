# Team Feedback Board

A lightweight, real-time web application for teams to share ideas, provide feedback, and upvote what matters most. Built with vanilla web technologies and powered by Firebase Firestore.

## Features

*   **Real-time Updates:** Instantly see new feedback and vote count changes without refreshing the page.
*   **Upvoting System:** Users can upvote feedback cards to highlight popular ideas.
*   **Clean Design:** A modern, minimal, card-based UI.
*   **No Build Step:** Uses standard HTML, CSS, and ES Modules (`<script type="module">`).
*   **Persistent Storage:** Data is securely saved in a Firebase backend.

## Tech Stack

*   **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (ES Modules)
*   **Backend / Database:** Firebase Cloud Firestore (NoSQL BaaS)

## Getting Started

Because the application uses ES Modules, it must be served over a local HTTP server (opening the file directly via `file:///` will result in CORS errors).

### Prerequisites

You need a simple local web server. If you use Visual Studio Code, the easiest method is the **Live Server** extension.

### Running Locally

1.  Clone or download this repository.
2.  Open the project folder (`team-feedback-app`) in VS Code.
3.  Right-click on `index.html` and select **"Open with Live Server"**.
4.  The application will open in your default browser at `http://localhost:5500` (or similar port).

Alternatively, if you have Python installed, open your terminal in the project directory and run:
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

## Deployment

This application is designed to be easily deployed to [Vercel](https://vercel.com/) via GitHub.

1.  Push this repository to your GitHub account.
2.  Log in to Vercel and click **Add New** > **Project**.
3.  Import the repository from GitHub.
4.  Leave all build settings as default (Framework Preset: Other) because this is a standard HTML/CSS/JS site.
5.  Click **Deploy**.

## Firebase Configuration

The application is currently configured to connect to the "team-feedback-board" Firebase project. 
The configuration is located at the top of the `app.js` file:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "team-feedback-board.firebaseapp.com",
  projectId: "team-feedback-board",
  // ...
};
```

*(Note: In a production environment with sensitive data, ensure suitable Firebase Security Rules are in place rather than test mode).*
