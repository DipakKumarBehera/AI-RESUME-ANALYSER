// ============================================
// AI RESUME ANALYZER
// FRONTEND JAVASCRIPT
// ============================================


// ================= ELEMENTS =================

const resumeInput = document.getElementById("resumeInput");
const uploadBox = document.getElementById("uploadBox");
const fileName = document.getElementById("fileName");
const analyzeBtn = document.getElementById("analyzeBtn");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const dashboard = document.getElementById("dashboard");
const analyzeAnother = document.getElementById("analyzeAnother");


// ================= FILE SELECTION =================

resumeInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        return;
    }

    validateFile(file);
});


// ================= FILE VALIDATION =================

function validateFile(file) {

    errorMessage.textContent = "";
    fileName.textContent = "";

    const isPDF =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

    const maxSize = 10 * 1024 * 1024;

    if (!isPDF) {

        errorMessage.textContent =
            "❌ Please upload a PDF file only.";

        resumeInput.value = "";

        return false;
    }

    if (file.size > maxSize) {

        errorMessage.textContent =
            "❌ File size must be less than 10 MB.";

        resumeInput.value = "";

        return false;
    }

    fileName.textContent =
        `✅ Selected: ${file.name}`;

    return true;
}


// ================= DRAG AND DROP =================

uploadBox.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadBox.classList.add("dragover");
});


uploadBox.addEventListener("dragleave", function () {

    uploadBox.classList.remove("dragover");
});


uploadBox.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadBox.classList.remove("dragover");

    const file = event.dataTransfer.files[0];

    if (!file) {
        return;
    }

    resumeInput.files = event.dataTransfer.files;

    validateFile(file);
});


// ================= ANALYZE BUTTON =================

analyzeBtn.addEventListener("click", function () {

    errorMessage.textContent = "";

    const file = resumeInput.files[0];

    if (!file) {

        errorMessage.textContent =
            "❌ Please upload your resume first.";

        return;
    }

    if (!validateFile(file)) {
        return;
    }

    startAnalysis();
});


// ================= START ANALYSIS =================

function startAnalysis() {

    analyzeBtn.disabled = true;

    analyzeBtn.textContent =
        "⏳ Analyzing...";

    loading.classList.remove("hidden");

    /*
        CURRENTLY THIS IS DEMO DATA.

        Later we will replace this section with:

        fetch("http://127.0.0.1:5000/analyze", {
            method: "POST",
            body: formData
        })

        The Flask backend will then analyze
        the real resume.
    */

    setTimeout(function () {

        showDemoResults();

        loading.classList.add("hidden");

        analyzeBtn.disabled = false;

        analyzeBtn.textContent =
            "🔍 Analyze My Resume";

    }, 1800);
}


// ================= DEMO RESULTS =================

function showDemoResults() {

    document.getElementById("resumeScore").textContent = "84%";

    document.getElementById("atsScore").textContent = "88%";

    document.getElementById("profileScore").textContent = "82%";


    dashboard.classList.add("show");

    dashboard.scrollIntoView({
        behavior: "smooth"
    });
}


// ================= ANALYZE ANOTHER =================

analyzeAnother.addEventListener("click", function () {

    resumeInput.value = "";

    fileName.textContent = "";

    errorMessage.textContent = "";

    dashboard.classList.remove("show");

    window.scrollTo({
        top: document.getElementById("analyzer").offsetTop - 80,
        behavior: "smooth"
    });

});


// ================= NAVIGATION =================

document.querySelectorAll("a[href^='#']").forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ================= CONSOLE MESSAGE =================

console.log(
    "🤖 AI Resume Analyzer frontend loaded successfully!"
);