
import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

// ELEMENTS
const reviewForm = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");
const customerName = document.getElementById("customerName");
const customerRating = document.getElementById("customerRating");
const reviewMessage = document.getElementById("reviewMessage");
const submitButton = document.getElementById("submitReview");
const formMessage = document.getElementById("formMessage");
const ratingHint = document.getElementById("ratingHint");
const starButtons = document.querySelectorAll("#starRating button");

// CURRENT YEAR
document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// STAR RATING
let selectedRating = 0;

starButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRating = Number(button.dataset.rating);
    customerRating.value = selectedRating;

    starButtons.forEach((star) => {
      star.classList.toggle(
        "active",
        Number(star.dataset.rating) <= selectedRating
      );
    });

    ratingHint.textContent = `${selectedRating} out of 5 stars`;
  });
});

// LOAD CUSTOMER REVIEWS
const reviewsQuery = collection(db, "Reviews");

onSnapshot(
  reviewsQuery,
  (snapshot) => {
    reviewsList.innerHTML = "";

    if (snapshot.empty) {
      reviewsList.innerHTML = `
        <p class="no-reviews">
          No customer reviews yet. Be the first to share your experience!
        </p>
      `;
      return;
    }

    const reviews = snapshot.docs.map((document) => ({
      ...document.data(),
      id: document.id
    }));

    // SORT NEWEST FIRST
    reviews.sort((a, b) => {
      const dateA = a.createdAt?.toMillis?.() || 0;
      const dateB = b.createdAt?.toMillis?.() || 0;
      return dateB - dateA;
    });

    // DISPLAY LATEST 10 REVIEWS
    reviews.slice(0, 10).forEach((review) => {
      const card = document.createElement("article");
      card.className = "review-card";

      const stars = document.createElement("div");
      stars.className = "review-stars";
      stars.textContent =
        "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

      const name = document.createElement("h3");
      name.textContent = review.name;

      const message = document.createElement("p");
      message.textContent = review.message;

      const date = document.createElement("span");
      date.className = "review-date";

      if (review.createdAt?.toDate) {
        date.textContent = review.createdAt
          .toDate()
          .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
          });
      }

      card.append(stars, name, message, date);
      reviewsList.appendChild(card);
    });
  },
  (error) => {
    console.error("Error loading reviews:", error);
    reviewsList.textContent =
      "Unable to load reviews. Please try again later.";
  }
);

// SUBMIT CUSTOMER REVIEW
reviewForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = customerName.value.trim();
  const message = reviewMessage.value.trim();

  if (name.length < 2 || name.length > 50) {
    formMessage.textContent =
      "Please enter a name between 2 and 50 characters.";
    return;
  }

  if (selectedRating < 1 || selectedRating > 5) {
    formMessage.textContent = "Please select a star rating.";
    return;
  }

  if (message.length < 5 || message.length > 500) {
    formMessage.textContent =
      "Your review must be between 5 and 500 characters.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";
  formMessage.textContent = "";

  try {
    await addDoc(collection(db, "Reviews"), {
      name: name,
      rating: selectedRating,
      message: message,
      createdAt: serverTimestamp()
    });

    formMessage.textContent =
      "Thank you! Your review has been published successfully.";

    formMessage.style.color = "green";

    reviewForm.reset();

    selectedRating = 0;
    customerRating.value = 0;

    starButtons.forEach((star) => {
      star.classList.remove("active");
    });

    ratingHint.textContent = "Select your rating";

  } catch (error) {
    console.error("Review submission error:", error);

    formMessage.textContent =
      "Unable to submit your review. Please try again.";

    formMessage.style.color = "red";

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Review";
  }
});
