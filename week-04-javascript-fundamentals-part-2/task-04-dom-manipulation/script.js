// 1. Select elements with getElementById(), querySelector(), and querySelectorAll().
const studentNameElement = document.getElementById("student-name");
const profileCard = document.querySelector(".profile-card");
const detailElements = document.querySelectorAll(".detail");
const profileMessageElement = document.getElementById("profile-message");
const studentMarkElement = document.getElementById("student-mark");
const activityList = document.querySelector("#activity-list");
const activityCountElement = document.getElementById("activity-count");

// Use the selected elements to display labeled information in the developer console.
console.log("Student selected with getElementById():", studentNameElement.textContent);
console.log("Profile selected with querySelector():", profileCard.className);
console.log("Number of details selected with querySelectorAll():", detailElements.length);

const updateProfileButton = document.getElementById("update-profile-button");
const styleProfileButton = document.getElementById("style-profile-button");
const addActivityButton = document.getElementById("add-activity-button");

// Keep the activity count label in sync with the current list.
function updateActivityCount() {
  const activityCount = activityList.querySelectorAll(".activity-item").length;
  activityCountElement.textContent = `${activityCount} ${activityCount === 1 ? "activity" : "activities"}`;
}

// Update textContent and innerHTML to change visible profile information.
updateProfileButton.addEventListener("click", () => {
  studentNameElement.textContent = "Aarav Sharma · Updated";
  studentMarkElement.textContent = "90 / 100";
  profileMessageElement.innerHTML = "Great work! <strong>Aarav's mark has been updated to 90.</strong>";
  updateProfileButton.textContent = "Profile updated";
});

// Change a CSS style dynamically by toggling a class on the profile card.
styleProfileButton.addEventListener("click", () => {
  const isHighlighted = profileCard.classList.toggle("is-highlighted");
  styleProfileButton.textContent = isHighlighted ? "Remove highlight" : "Highlight profile";
});

// Create an activity element and append it to the list.
addActivityButton.addEventListener("click", () => {
  const newActivity = document.createElement("li");
  newActivity.className = "activity-item";
  newActivity.innerHTML = '<span class="activity-dot" aria-hidden="true"></span><span>Practiced DOM manipulation</span><button class="remove-activity-button" type="button" aria-label="Remove DOM practice activity">Remove</button>';
  activityList.appendChild(newActivity);
  updateActivityCount();
});

// Use event delegation so the remove buttons also work for newly added activities.
activityList.addEventListener("click", (event) => {
  if (event.target.matches(".remove-activity-button")) {
    event.target.closest(".activity-item").remove();
    updateActivityCount();
  }
});
