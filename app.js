// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp,
  doc,
  updateDoc,
  increment
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDCFTvtrQHveogpj7sbW6uiGYJ1v0uVkLE",
  authDomain: "team-feedback-board.firebaseapp.com",
  projectId: "team-feedback-board",
  storageBucket: "team-feedback-board.firebasestorage.app",
  messagingSenderId: "771042572620",
  appId: "1:771042572620:web:1d23c0c256f66d107b37e9",
  measurementId: "G-N52D0XPCCM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// DOM Elements
const form = document.getElementById('feedback-form');
const input = document.getElementById('feedback-input');
const postBtn = document.getElementById('post-btn');
const container = document.getElementById('feedback-container');

// State
let isSubmitting = false;

// Collection Reference
const feedbackCollection = collection(db, 'feedback');

// Format date helper
function formatDate(timestamp) {
  if (!timestamp) return 'Just now';
  const data = timestamp.toDate();
  return data.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

// Render a single feedback card
function createCardElement(doc) {
  const data = doc.data();
  const id = doc.id;
  const card = document.createElement('div');
  card.className = 'feedback-card';
  card.id = `feedback-${id}`;

  const text = document.createElement('div');
  text.className = 'feedback-content';
  text.innerHTML = `
    <div class="feedback-text">${escapeHtml(data.text)}</div>
    <div class="feedback-meta">${formatDate(data.createdAt)}</div>
  `;

  const voteControls = document.createElement('div');
  voteControls.className = 'vote-controls';
  voteControls.innerHTML = `
    <button class="upvote-btn" data-id="${id}" aria-label="Upvote">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
      </svg>
    </button>
    <span class="vote-count">${data.votes || 0}</span>
  `;

  // Attach event listener to upvote button
  const upvoteBtn = voteControls.querySelector('.upvote-btn');
  upvoteBtn.addEventListener('click', () => handleUpvote(id));

  card.appendChild(text);
  card.appendChild(voteControls);

  return card;
}

// Simple HTML escaper to prevent XSS
function escapeHtml(unsafe) {
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Listen for real-time updates
function listenToFeedback() {
  container.innerHTML = '<div class="loading">Loading feedback...</div>';
  const q = query(feedbackCollection, orderBy('createdAt', 'desc'));
  
  onSnapshot(q, (snapshot) => {
    container.innerHTML = '';
    if (snapshot.empty) {
      container.innerHTML = '<div class="loading">No feedback yet. Be the first to share!</div>';
      return;
    }

    snapshot.forEach((doc) => {
      const card = createCardElement(doc);
      container.appendChild(card);
    });
  }, (error) => {
    console.error("Error fetching feedback: ", error);
    container.innerHTML = `<div class="loading">Error loading feedback. Please check your internet connection.</div>`;
  });
}

// Handle form submission
async function handleSubmit(e) {
  e.preventDefault();
  const text = input.value.trim();
  if (!text || isSubmitting) return;

  try {
    isSubmitting = true;
    postBtn.disabled = true;
    postBtn.textContent = 'Posting...';

    await addDoc(feedbackCollection, {
      text: text,
      votes: 0,
      createdAt: serverTimestamp()
    });

    // Reset form
    form.reset();
  } catch (error) {
    console.error("Error adding document: ", error);
    alert('Failed to post feedback. Please try again.');
  } finally {
    isSubmitting = false;
    postBtn.disabled = false;
    postBtn.textContent = 'Post Feedback';
  }
}

// Handle upvote
async function handleUpvote(id) {
  try {
    const docRef = doc(db, 'feedback', id);
    await updateDoc(docRef, {
      votes: increment(1)
    });
  } catch (error) {
    console.error("Error updating document: ", error);
    alert('Failed to upvote. Please try again.');
  }
}

// Initialize
form.addEventListener('submit', handleSubmit);
listenToFeedback();
