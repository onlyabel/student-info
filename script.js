// Function to add a new course input row
function addCourse() {
    const container = document.getElementById("courses-container");
    const row = document.createElement("div");
    row.className = "course-row";
    row.innerHTML = `
        <input type="text" placeholder="Course Name" class="course-name">
        <input type="number" placeholder="Credit Hours" class="credit-hours" min="1" required>
        <input type="number" placeholder="Score (0-100)" class="score" min="0" max="100" required>
    `;
    container.appendChild(row);
}

// Helper function to convert numerical score to Grade Point and Letter Grade
function getGradeDetails(score) {
    if (score >= 90) return { letter: "A+", point: 4.0 };
    if (score >= 85) return { letter: "A", point: 4.0 };
    if (score >= 80) return { letter: "A-", point: 3.75 };
    if (score >= 75) return { letter: "B+", point: 3.5 };
    if (score >= 70) return { letter: "B", point: 3.0 };
    if (score >= 65) return { letter: "B-", point: 2.75 };
    if (score >= 60) return { letter: "C+", point: 2.5 };
    if (score >= 50) return { letter: "C", point: 2.0 };
    if (score >= 45) return { letter: "C-", point: 1.75 };
    if (score >= 40) return { letter: "D", point: 1.0 };
    return { letter: "F", point: 0.0 };
}

// Main function to calculate CGPA and overall standing
function calculateCGPA() {
    const credits = document.querySelectorAll(".credit-hours");
    const scores = document.querySelectorAll(".score");
    const names = document.querySelectorAll(".course-name");

    let totalQualityPoints = 0;
    let totalCredits = 0;
    let breakdownHTML = "<h3>Course Breakdown:</h3><ul>";

    for (let i = 0; i < credits.length; i++) {
        const credit = parseFloat(credits[i].value);
        const score = parseFloat(scores[i].value);
        const courseName = names[i].value || `Course ${i + 1}`;

        if (!isNaN(credit) && !isNaN(score) && credit > 0 && score >= 0 && score <= 100) {
            const gradeInfo = getGradeDetails(score);
            totalQualityPoints += credit * gradeInfo.point;
            totalCredits += credit;

            breakdownHTML += `<li>${courseName}: <strong>${gradeInfo.letter}</strong> (${gradeInfo.point.toFixed(2)} pts)</li>`;
        }
    }

    breakdownHTML += "</ul>";
    const resultDiv = document.getElementById("result");

    if (totalCredits === 0) {
        resultDiv.innerHTML = "<p style='color:red;'>Please enter valid credit hours and scores (0–100).</p>";
        return;
    }

    const cgpa = totalQualityPoints / totalCredits;
    resultDiv.innerHTML = `
        ${breakdownHTML}
        <p>Total Credits: ${totalCredits}</p>
        <p>Final CGPA: ${cgpa.toFixed(2)} / 4.00</p>
    `;
}
