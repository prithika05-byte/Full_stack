
// Sample Student Records
let students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "English", mark: 76 }
];

// Generate Grade
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}

// Add Student
function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const mark = Number(document.getElementById("mark").value);

    if (!name || !subject ||
        document.getElementById("mark").value === "" ||
        !Number.isFinite(mark) || mark < 0 || mark > 100) {
        alert("Please enter valid student details and mark (0-100).");
        return;
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    document.getElementById("studentName").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("mark").value = "";

    displayStudents();
}

// Display Students
function displayStudents(list = students) {
    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    list.forEach(student => {
        const row = document.createElement("tr");

        [student.id, student.name, student.subject,
         student.mark, getGrade(student.mark)].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(student.id);

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    updateSummary();
}

// Delete Student
function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    displayStudents();
}

// Calculate Summary
function updateSummary() {
    const total = students.length;

    const average = total
        ? students.reduce((sum, s) => sum + s.mark, 0) / total
        : 0;

    const highest = total
        ? Math.max(...students.map(s => s.mark))
        : 0;

    document.getElementById("totalStudents").textContent = total;
    document.getElementById("averageMark").textContent = average.toFixed(2);
    document.getElementById("highestMark").textContent = highest;
}

// Search Student
function searchStudent() {
    const query = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const found = students.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.subject.toLowerCase().includes(query)
    );

    displayStudents(found);
}

// Export JSON File
function exportJSON() {
    const jsonText = JSON.stringify(students, null, 2);
    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "students.json";
    link.click();

    URL.revokeObjectURL(url);
}

// Import JSON File
async function importJSON(event) {
    const file = event.target.files[0];

    if (!file) return;

    try {
        const text = await file.text();
        const records = JSON.parse(text);

        if (!Array.isArray(records) ||
            !records.every(s =>
                s &&
                Number.isSafeInteger(s.id) && s.id > 0 &&
                typeof s.name === "string" && s.name.trim() &&
                typeof s.subject === "string" && s.subject.trim() &&
                typeof s.mark === "number" &&
                Number.isFinite(s.mark) &&
                s.mark >= 0 && s.mark <= 100
            )) {
            throw new Error("Invalid student records");
        }

        students = records;
        displayStudents();
        alert("Student records imported successfully!");

    } catch (error) {
        alert("Invalid JSON file. Please select a valid student file.");
    }

    event.target.value = "";
}

// Reset Sample Data
function resetData() {
    students = [
        { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
        { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
        { id: 3, name: "Priya", subject: "English", mark: 76 }
    ];

    document.getElementById("searchInput").value = "";
    displayStudents();
}

// Button Events
document.getElementById("addBtn").addEventListener("click", addStudent);
document.getElementById("searchInput").addEventListener("input", searchStudent);
document.getElementById("exportBtn").addEventListener("click", exportJSON);
document.getElementById("importFile").addEventListener("change", importJSON);
document.getElementById("resetBtn").addEventListener("click", resetData);

// Initial Display
displayStudents();
