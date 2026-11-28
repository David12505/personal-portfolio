
/* =========================================
   JavaScript Interactivity Assignment
   Personal Portfolio
========================================= */

// Feature 1: Button Changes Content

const messageButton =
  document.getElementById("message-button");

const learningMessage =
  document.getElementById("learning-message");

let goalIsShowing = false;

messageButton.addEventListener("click", function() {
  goalIsShowing = !goalIsShowing;

  if (goalIsShowing) {
    learningMessage.textContent =
      "My goal is to finish my degree, improve " +
      "my IT skills, and pursue a career in " +
      "network administration.";

    messageButton.textContent = "Hide My Goal";
  } else {
    learningMessage.textContent =
      "Click the button to learn more about my goals.";

    messageButton.textContent = "Show My Goal";
  }
});


// Feature 2: Change Style While Typing

const colorInput =
  document.getElementById("color-input");

const colorPreview =
  document.getElementById("color-preview");

colorInput.addEventListener("input", function() {
  const selectedColor = colorInput.value.trim();

  if (
    selectedColor !== "" &&
    CSS.supports("color", selectedColor)
  ) {
    colorPreview.style.borderColor = selectedColor;
    colorPreview.style.borderWidth = "6px";
    colorPreview.classList.add("preview-active");
  } else {
    colorPreview.style.borderColor = "#17324d";
    colorPreview.style.borderWidth = "3px";
    colorPreview.classList.remove("preview-active");
  }
});


// Feature 3: Add and Remove Goals

const goalInput =
  document.getElementById("goal-input");

const addGoalButton =
  document.getElementById("add-goal-button");

const goalList =
  document.getElementById("goal-list");

const goalStatus =
  document.getElementById("goal-status");

function addNewGoal() {
  const newGoal = goalInput.value.trim();

  if (newGoal === "") {
    goalStatus.textContent =
      "Please enter a goal before adding it.";
    goalInput.focus();
    return;
  }

  // Create a new list item
  const listItem = document.createElement("li");

  const goalText = document.createElement("span");
  goalText.textContent = newGoal;

  // Create remove button
  const removeButton = document.createElement("button");

  removeButton.textContent = "Remove";
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.setAttribute(
    "aria-label",
    "Remove goal: " + newGoal
  );

  // Remove the goal when clicked
  removeButton.addEventListener("click", function() {
    listItem.remove();
    goalStatus.textContent = "Goal removed.";
  });

  // Add elements to the list
  listItem.appendChild(goalText);
  listItem.appendChild(removeButton);
  goalList.appendChild(listItem);

  goalStatus.textContent = "Goal added successfully.";

  goalInput.value = "";
  goalInput.focus();
}

// Add goal when button is clicked
addGoalButton.addEventListener("click", addNewGoal);

// Add goal when Enter is pressed
goalInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    addNewGoal();
  }
});
