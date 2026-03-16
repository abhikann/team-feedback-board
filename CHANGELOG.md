# Changelog

All notable changes to the Team Feedback Board project will be documented in this file.

## [1.0.0] - 2026-03-16

### Added
- Initial project setup.
- Basic HTML structure (`index.html`) with header, feedback posting form, and feedback display grid.
- Modern, clean CSS styling (`style.css`) using CSS variables and flexbox/grid layouts.
- Firebase integration (`app.js`) utilizing Firebase Web SDK v11.
- Functionality to post new feedback text to Firestore.
- Real-time snapshot listener to automatically fetch and display new feedback as cards.
- Upvote functionality to increment vote counts directly on Firestore documents.
- XSS prevention helper function (`escapeHtml`) when rendering feedback text.
- Comprehensive `README.md` and initial `CHANGELOG.md` documentation.
