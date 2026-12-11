
/* ========================================
   PERSONAL PORTFOLIO - JAVASCRIPT
   Homepage Interactions, Form Validation
   and GitHub API Bonus
======================================== */

// FEATURE 1: SHOW/HIDE LEARNING GOAL

const messageButton =
  document.getElementById("message-button");

const learningMessage =
  document.getElementById("learning-message");

if (messageButton && learningMessage) {
  let goalIsShowing = false;

  messageButton.addEventListener("click", function () {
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
}


// FEATURE 2: LIVE COLOR PREVIEW

const colorInput =
  document.getElementById("color-input");

const colorPreview =
  document.getElementById("color-preview");

if (colorInput && colorPreview) {
  colorInput.addEventListener("input", function () {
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
}


// FEATURE 3: DYNAMIC GOAL LIST

const goalInput =
  document.getElementById("goal-input");

const addGoalButton =
  document.getElementById("add-goal-button");

const goalList =
  document.getElementById("goal-list");

const goalStatus =
  document.getElementById("goal-status");

if (goalInput && addGoalButton && goalList && goalStatus) {

  function addNewGoal() {
    const newGoal = goalInput.value.trim();

    if (newGoal === "") {
      goalStatus.textContent =
        "Please enter a goal before adding it.";
      goalInput.focus();
      return;
    }

    const listItem = document.createElement("li");

    const goalText = document.createElement("span");
    goalText.textContent = newGoal;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.className = "remove-button";

    removeButton.setAttribute(
      "aria-label",
      "Remove goal: " + newGoal
    );

    removeButton.addEventListener("click", function () {
      listItem.remove();
      goalStatus.textContent = "Goal removed.";
    });

    listItem.appendChild(goalText);
    listItem.appendChild(removeButton);
    goalList.appendChild(listItem);

    goalStatus.textContent = "Goal added successfully.";
    goalInput.value = "";
    goalInput.focus();
  }

  addGoalButton.addEventListener("click", addNewGoal);

  goalInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addNewGoal();
    }
  });
}


// FEATURE 4: CONTACT FORM VALIDATION

const contactForm =
  document.getElementById("contact-form");

const formStatus =
  document.getElementById("form-status");

if (contactForm && formStatus) {

  const fieldIds = [
    "full-name",
    "email",
    "subject",
    "message"
  ];

  const fields = fieldIds.map(function (id) {
    return document.getElementById(id);
  });

  // Display or hide an error under an input
  function showError(field, message) {
    const errorElement = document.getElementById(
      field.id + "-error"
    );

    if (errorElement) {
      errorElement.textContent = message;
      errorElement.hidden = message === "";
    }

    if (message !== "") {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
  }

  // Check empty fields and email format
  function validateField(field) {
    const value = field.value.trim();

    if (value === "") {
      showError(field, "This field is required.");
      return false;
    }

    if (
      field.id === "email" &&
      (!field.validity.valid ||
       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    ) {
      showError(
        field,
        "Please enter a valid email address."
      );
      return false;
    }

    showError(field, "");
    return true;
  }

  // Revalidate errors as the user corrects them
  fields.forEach(function (field) {
    if (!field) return;

    function checkCorrection() {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }

      formStatus.textContent = "";
    }

    field.addEventListener("input", checkCorrection);
    field.addEventListener("change", checkCorrection);
  });

  // Validate form when submitted
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalidField = null;

    fields.forEach(function (field) {
      if (!field) return;

      if (!validateField(field) && !firstInvalidField) {
        firstInvalidField = field;
      }
    });

    if (firstInvalidField) {
      formStatus.textContent =
        "Please correct the highlighted fields.";

      firstInvalidField.focus();
      return;
    }

    formStatus.textContent =
      "Your information looks good! " +
      "This is a demo, so no message was sent.";

    contactForm.reset();

    fields.forEach(function (field) {
      if (field) {
        showError(field, "");
      }
    });
  });
}


// FEATURE 5: GITHUB API BONUS

const githubButton =
  document.getElementById("github-button");

const githubResult =
  document.getElementById("github-result");

if (githubButton && githubResult) {

  githubButton.addEventListener("click", function () {
    githubResult.textContent = "Loading GitHub profile...";
    githubButton.disabled = true;

    fetch("https://api.github.com/users/David12505")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("GitHub API request failed.");
        }

        return response.json();
      })

      .then(function (profile) {
        githubResult.textContent = "";

        const heading = document.createElement("h3");
        heading.textContent =
          profile.name || profile.login;

        const username = document.createElement("p");
        username.textContent =
          "Username: " + profile.login;

        const repositories = document.createElement("p");
        repositories.textContent =
          "Public Repositories: " + profile.public_repos;

        const followers = document.createElement("p");
        followers.textContent =
          "Followers: " + profile.followers;

        const profileLink = document.createElement("a");
        profileLink.href = profile.html_url;
        profileLink.textContent = "View My GitHub Profile";
        profileLink.target = "_blank";
        profileLink.rel = "noopener noreferrer";

        githubResult.appendChild(heading);
        githubResult.appendChild(username);
        githubResult.appendChild(repositories);
        githubResult.appendChild(followers);
        githubResult.appendChild(profileLink);
      })

      .catch(function (error) {
        console.error(error);

        githubResult.textContent =
          "Could not load GitHub information. " +
          "Please try again later.";
      })

      .finally(function () {
        githubButton.disabled = false;
      });
  });
}
