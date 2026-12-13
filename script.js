"use strict";

const headingToggle = document.getElementById("heading-color-toggle");
const pageHeading = document.getElementById("page-title");

if (headingToggle && pageHeading) {
  headingToggle.addEventListener("click", () => {
    const highlighted = pageHeading.classList.toggle("hero-title--highlighted");
    headingToggle.setAttribute("aria-pressed", String(highlighted));
  });
}

const announcementsToggle = document.getElementById("announcements-toggle");
const announcementsContent = document.getElementById("announcements-content");

if (announcementsToggle && announcementsContent) {
  announcementsToggle.addEventListener("click", () => {
    const expanded = announcementsToggle.getAttribute("aria-expanded") === "true";
    announcementsContent.hidden = expanded;
    announcementsToggle.setAttribute("aria-expanded", String(!expanded));
    announcementsToggle.textContent = expanded ? "Show announcements" : "Hide announcements";
  });
}

const timetableDay = document.getElementById("timetable-day");
const timetableStatus = document.getElementById("timetable-status");
const timetableRows = document.querySelectorAll("#timetable tbody tr[data-day]");

if (timetableDay && timetableStatus && timetableRows.length > 0) {
  timetableDay.addEventListener("change", () => {
    const selectedDay = timetableDay.value;
    let visibleRows = 0;

    timetableRows.forEach((row) => {
      const showRow = selectedDay === "all" || row.dataset.day === selectedDay;
      row.hidden = !showRow;
      if (showRow) visibleRows += 1;
    });

    if (selectedDay === "all") {
      timetableStatus.textContent = "Showing the full timetable.";
    } else if (visibleRows === 0) {
      timetableStatus.textContent = `No lectures are listed for ${selectedDay}.`;
    } else {
      timetableStatus.textContent = `Showing lectures for ${selectedDay}.`;
    }
  });
}

const welcomeForm = document.getElementById("welcome-form");
const welcomeName = document.getElementById("welcome-name");
const welcomeMessage = document.getElementById("welcome-message");

if (welcomeForm && welcomeName && welcomeMessage) {
  welcomeForm.noValidate = true;
  welcomeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = welcomeName.value.trim();

    welcomeName.setCustomValidity(name ? "" : "Enter your name to see a welcome message.");
    if (!name) {
      welcomeName.reportValidity();
      welcomeName.focus();
      return;
    }

    welcomeMessage.textContent = `Welcome to KISII UNIVERSITY, ${name}! Explore the Computing Science Department.`;
  });

  welcomeName.addEventListener("input", () => welcomeName.setCustomValidity(""));
}

const inquiryForm = document.getElementById("student-inquiry-form");

if (inquiryForm) {
  const inquiryRecipient = "langatgeoffry643@gmail.com";
  const fullName = document.getElementById("full-name");
  const email = document.getElementById("email");
  const programme = document.getElementById("programme");
  const studyYear = document.getElementById("study-year");
  const studyModeGroup = document.getElementById("study-mode-group");
  const studyModeInputs = inquiryForm.querySelectorAll('input[name="study_mode"]');
  const feedback = document.getElementById("form-feedback");
  let attemptedSubmit = false;

  const displayError = (control, errorId, message) => {
    const error = document.getElementById(errorId);
    if (!error) return;

    error.textContent = message;
    error.hidden = !message;
    if (control) {
      if (message) {
        control.setAttribute("aria-invalid", "true");
      } else {
        control.removeAttribute("aria-invalid");
      }
    }
  };

  const validateInquiry = () => {
    const errors = [];
    const nameValue = fullName.value.trim();
    const emailValue = email.value.trim();
    const programmeValue = programme.value;
    const yearValue = studyYear.value;
    const studyModeSelected = inquiryForm.querySelector('input[name="study_mode"]:checked');

    const nameError = nameValue ? "" : "Enter your full name.";
    displayError(fullName, "full-name-error", nameError);
    if (nameError) errors.push(fullName);

    let emailError = "";
    if (!emailValue) {
      emailError = "Enter your email address.";
    } else if (!email.validity.valid) {
      emailError = "Enter a valid email address, such as name@example.com.";
    }
    displayError(email, "email-error", emailError);
    if (emailError) errors.push(email);

    const programmeError = programmeValue ? "" : "Select a programme of interest.";
    displayError(programme, "programme-error", programmeError);
    if (programmeError) errors.push(programme);

    const yearError = yearValue ? "" : "Select your year of study.";
    displayError(studyYear, "study-year-error", yearError);
    if (yearError) errors.push(studyYear);

    const studyModeError = studyModeSelected ? "" : "Choose a preferred study mode.";
    displayError(studyModeGroup, "study-mode-error", studyModeError);
    if (studyModeGroup) {
      if (studyModeError) {
        studyModeGroup.setAttribute("aria-invalid", "true");
      } else {
        studyModeGroup.removeAttribute("aria-invalid");
      }
    }
    if (studyModeError && studyModeInputs.length > 0) errors.push(studyModeInputs[0]);

    return errors;
  };

  inquiryForm.noValidate = true;
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    attemptedSubmit = true;
    if (feedback) feedback.textContent = "";

    const errors = validateInquiry();
    if (errors.length > 0) {
      errors[0].focus();
      return;
    }

    const selectedStudyMode = inquiryForm.querySelector('input[name="study_mode"]:checked');
    const studyMode = selectedStudyMode.value === "full-time" ? "Full-time" : "Part-time";
    const subject = `Computing Science Department inquiry from ${fullName.value.trim()}`;
    const body = [
      `Full name: ${fullName.value.trim()}`,
      `Email address: ${email.value.trim()}`,
      `Student ID: ${document.getElementById("student-id").value.trim() || "Not provided"}`,
      `Programme: ${programme.options[programme.selectedIndex].text}`,
      `Year of study: ${studyYear.options[studyYear.selectedIndex].text}`,
      `Preferred study mode: ${studyMode}`,
      "",
      "Questions or additional information:",
      document.getElementById("message").value.trim() || "None provided"
    ].join("\n");

    if (feedback) {
      const emailDraft = document.createElement("a");
      emailDraft.href = `mailto:${inquiryRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      emailDraft.textContent = "Open your email draft";
      feedback.replaceChildren("Your inquiry is ready. ", emailDraft);
    }
  });

  inquiryForm.addEventListener("input", () => {
    if (!attemptedSubmit) return;
    validateInquiry();
    if (feedback) feedback.textContent = "";
  });

  inquiryForm.addEventListener("change", () => {
    if (!attemptedSubmit) return;
    validateInquiry();
    if (feedback) feedback.textContent = "";
  });
}
