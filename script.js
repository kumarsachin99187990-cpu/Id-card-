// ==============================
// IDORA - STUDENT ID STUDIO
// ==============================


// THEME TOGGLE

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("idora-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeIcon.textContent = "☾";
}

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeIcon.textContent = isDark ? "☾" : "☼";

  localStorage.setItem(
    "idora-theme",
    isDark ? "dark" : "light"
  );

});


// ELEMENTS

const form = document.getElementById("idForm");

const studentName = document.getElementById("studentName");
const rollNo = document.getElementById("rollNo");
const year = document.getElementById("year");
const college = document.getElementById("college");
const course = document.getElementById("course");
const branch = document.getElementById("branch");
const address = document.getElementById("address");
const phone = document.getElementById("phone");
const photo = document.getElementById("photo");

const previewName = document.getElementById("previewName");
const previewRoll = document.getElementById("previewRoll");
const previewYear = document.getElementById("previewYear");
const previewCollege = document.getElementById("previewCollege");
const previewCourse = document.getElementById("previewCourse");
const previewBranch = document.getElementById("previewBranch");
const previewAddress = document.getElementById("previewAddress");
const previewPhone = document.getElementById("previewPhone");
const previewSection = document.getElementById("previewSection");
const previewValidity = document.getElementById("previewValidity");

const previewPhoto = document.getElementById("previewPhoto");
const photoPlaceholder = document.getElementById("photoPlaceholder");
const uploadText = document.getElementById("uploadText");


// LIVE PREVIEW

function updatePreview() {

  previewName.textContent =
    studentName.value.trim() || "Your Name";

  previewRoll.textContent =
    rollNo.value.trim() || "000000";

  previewYear.textContent =
    year.value || "1st Year";

  previewCollege.textContent =
    college.value.trim() || "YOUR INSTITUTION";

  previewCourse.textContent =
    course.value || "B.Tech";

  previewBranch.textContent =
    branch.value || "Computer Science";

  previewAddress.textContent =
    address.value.trim() || "Your address will appear here";

  previewPhone.textContent =
    phone.value.trim() || "Your phone number";

  const selectedSection =
    document.querySelector('input[name="section"]:checked');

  previewSection.textContent =
    selectedSection ? selectedSection.value : "A";

  previewValidity.textContent =
    new Date().getFullYear() + 1;

}


// UPDATE WHEN USER TYPES

const inputs = [
  studentName,
  rollNo,
  year,
  college,
  course,
  branch,
  address,
  phone
];

inputs.forEach(input => {
  input.addEventListener("input", updatePreview);
  input.addEventListener("change", updatePreview);
});

document.querySelectorAll('input[name="section"]').forEach(input => {
  input.addEventListener("change", updatePreview);
});


// PHOTO UPLOAD

photo.addEventListener("change", () => {

  const file = photo.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image.");
    photo.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Image size must be below 5 MB.");
    photo.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = event => {

    previewPhoto.src = event.target.result;
    previewPhoto.style.display = "block";

    photoPlaceholder.style.display = "none";

    uploadText.textContent = file.name;

  };

  reader.readAsDataURL(file);

});


// GENERATE ID CARD

form.addEventListener("submit", event => {

  event.preventDefault();

  updatePreview();

  alert("Your student ID card has been generated!");

  document.getElementById("idCard").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});


// CLEAR FORM

document.getElementById("clearBtn").addEventListener("click", () => {

  setTimeout(() => {

    previewPhoto.src = "";
    previewPhoto.style.display = "none";

    photoPlaceholder.style.display = "block";

    uploadText.textContent = "Upload your photograph";

    updatePreview();

  }, 0);

});


// PRINT ID CARD

document.getElementById("printBtn").addEventListener("click", () => {

  window.print();

});


// LOAD PDF LIBRARIES

function loadLibrary(src) {

  return new Promise((resolve, reject) => {

    const script = document.createElement("script");

    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(
      new Error("Could not load PDF library.")
    );

    document.head.appendChild(script);

  });

}


// DOWNLOAD PDF

document.getElementById("pdfBtn").addEventListener("click", async () => {

  const pdfButton = document.getElementById("pdfBtn");

  const student = studentName.value.trim();

  if (!student) {
    alert("Please enter the student's name first.");
    studentName.focus();
    return;
  }

  pdfButton.disabled = true;
  pdfButton.textContent = "Preparing PDF...";

  try {

    if (!window.html2canvas) {
      await loadLibrary(
        "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
      );
    }

    if (!window.jspdf) {
      await loadLibrary(
        "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
      );
    }

    const card = document.getElementById("idCard");

    const canvas = await html2canvas(card, {
      scale: 3,
      backgroundColor: "#ffffff",
      useCORS: true
    });

    const imageData = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    });

    const cardWidth = 100;
    const cardHeight =
      (canvas.height / canvas.width) * cardWidth;

    const x = (210 - cardWidth) / 2;
    const y = (297 - cardHeight) / 2;

    pdf.addImage(
      imageData,
      "PNG",
      x,
      y,
      cardWidth,
      cardHeight
    );

    const safeName = student.replace(/[^a-z0-9]/gi, "_");

    pdf.save(`${safeName}_ID_Card.pdf`);

  } catch (error) {

    console.error(error);
    alert("PDF download failed. Check your internet connection and try again.");

  } finally {

    pdfButton.disabled = false;
    pdfButton.textContent = "Download PDF";

  }

});


// INITIAL PREVIEW

updatePreview();
