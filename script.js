const jobForm = document.getElementById("jobForm");

const companyInput = document.getElementById("company");

const jobTitleInput = document.getElementById("jobTitle");

const appliedDateInput = document.getElementById("appliedDate");

const statusInput = document.getElementById("status");

const applicationsList = document.getElementById("applicationsList");

const searchInput = document.getElementById("searchInput");

const filterStatus = document.getElementById("filterStatus");

const submitBtn = document.getElementById("submitBtn");

const cancelBtn = document.getElementById("cancelBtn");

const formTitle = document.getElementById("formTitle");

const emptyMessage = document.getElementById("emptyMessage");

const toast = document.getElementById("toast");

const themeBtn = document.getElementById("themeBtn");

let applications = JSON.parse(localStorage.getItem("jobApplications")) || [];

let editingId = null;

/* Display Applications */

function displayApplications() {
  const search = searchInput.value.toLowerCase();

  const selectedStatus = filterStatus.value;

  const filtered = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search) ||
      application.jobTitle.toLowerCase().includes(search);

    const matchesStatus =
      selectedStatus === "All" || application.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  applicationsList.innerHTML = "";

  filtered.forEach((application) => {
    const row = document.createElement("tr");

    row.innerHTML = `

            <td>
                <strong>
                    ${application.company}
                </strong>
            </td>

            <td>
                ${application.jobTitle}
            </td>

            <td>
                ${application.appliedDate}
            </td>

            <td>

                <span class="status ${application.status}">
                    ${application.status}
                </span>

            </td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editApplication(${application.id})"
                >
                    ✏️ Edit
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteApplication(${application.id})"
                >
                    🗑️ Delete
                </button>

            </td>

        `;

    applicationsList.appendChild(row);
  });

  emptyMessage.style.display = filtered.length === 0 ? "block" : "none";

  updateStatistics();
}

/* Add / Edit */

jobForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const company = companyInput.value.trim();

  const jobTitle = jobTitleInput.value.trim();

  const appliedDate = appliedDateInput.value;

  const status = statusInput.value;

  if (editingId !== null) {
    const application = applications.find((item) => item.id === editingId);

    application.company = company;

    application.jobTitle = jobTitle;

    application.appliedDate = appliedDate;

    application.status = status;

    showToast("Application updated successfully!");
  } else {
    const newApplication = {
      id: Date.now(),

      company,

      jobTitle,

      appliedDate,

      status,
    };

    applications.push(newApplication);

    showToast("Application added successfully!");
  }

  saveApplications();

  resetForm();
});

/* Edit */

function editApplication(id) {
  const application = applications.find((item) => item.id === id);

  if (!application) return;

  companyInput.value = application.company;

  jobTitleInput.value = application.jobTitle;

  appliedDateInput.value = application.appliedDate;

  statusInput.value = application.status;

  editingId = id;

  formTitle.textContent = "✏️ Edit Job Application";

  submitBtn.textContent = "Update Application";

  cancelBtn.style.display = "block";

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

/* Delete */

function deleteApplication(id) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this application?",
  );

  if (!confirmDelete) return;

  applications = applications.filter((item) => item.id !== id);

  saveApplications();

  showToast("Application deleted successfully!");
}

/* Reset Form */

cancelBtn.addEventListener("click", resetForm);

function resetForm() {
  jobForm.reset();

  editingId = null;

  formTitle.textContent = "➕ Add Job Application";

  submitBtn.textContent = "Add Application";

  cancelBtn.style.display = "none";
}

/* Search */

searchInput.addEventListener("input", displayApplications);

/* Filter */

filterStatus.addEventListener("change", displayApplications);

/* Save */

function saveApplications() {
  localStorage.setItem("jobApplications", JSON.stringify(applications));

  displayApplications();
}

/* Statistics */

function updateStatistics() {
  const total = applications.length;

  const pending = applications.filter(
    (item) => item.status === "Applied",
  ).length;

  const interviews = applications.filter(
    (item) => item.status === "Interview",
  ).length;

  const selected = applications.filter(
    (item) => item.status === "Selected",
  ).length;

  document.getElementById("totalApplications").textContent = total;

  document.getElementById("pendingApplications").textContent = pending;

  document.getElementById("interviewApplications").textContent = interviews;

  document.getElementById("selectedApplications").textContent = selected;
}

/* Dark Mode */

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  const darkMode = document.body.classList.contains("dark");

  localStorage.setItem("jobDarkMode", darkMode);

  themeBtn.textContent = darkMode ? "☀️" : "🌙";
});

/* Load Dark Mode */

if (localStorage.getItem("jobDarkMode") === "true") {
  document.body.classList.add("dark");

  themeBtn.textContent = "☀️";
}

/* Toast */

function showToast(message) {
  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

/* Initial Display */

displayApplications();
