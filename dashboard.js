document.getElementById('startAttendanceBtn').addEventListener('click', function(e) {
    e.preventDefault();

    // Get selected values from the dropdowns
    const department = document.getElementById('department').value;
    const faculty = document.getElementById('faculty').value;
    const course = document.getElementById('course').value;
    const section = document.getElementById('section').value;

    // A basic check to ensure all fields are selected
    if (department === "" || faculty === "" || course === "" || section === "") {
        alert("দয়া করে সকল তথ্য নির্বাচন করুন।");
        return;
    }

    // You can pass the selected data to the next page, e.g., using URL parameters
    const queryParams = `?department=${department}&faculty=${faculty}&course=${course}&section=${section}`;
    
    // Redirect to the attendance page
    window.location.href = `attendance.html${queryParams}`;
});

// A function to populate the dropdowns based on real data
// This is a dummy function for demonstration purposes
function populateDropdowns() {
    const departments = ["CSE", "EEE", "BBA"];
    const faculties = ["Science", "Business"];
    const courses = ["CS101", "EE202", "BBA303"];
    const sections = ["A", "B", "C"];

    // Populate Department dropdown
    const departmentSelect = document.getElementById('department');
    departments.forEach(dep => {
        const option = document.createElement('option');
        option.value = dep;
        option.textContent = dep;
        departmentSelect.appendChild(option);
    });

    // Populate Faculty dropdown
    const facultySelect = document.getElementById('faculty');
    faculties.forEach(fac => {
        const option = document.createElement('option');
        option.value = fac;
        option.textContent = fac;
        facultySelect.appendChild(option);
    });

    // Populate Course dropdown
    const courseSelect = document.getElementById('course');
    courses.forEach(crs => {
        const option = document.createElement('option');
        option.value = crs;
        option.textContent = crs;
        courseSelect.appendChild(option);
    });

    // Populate Section dropdown
    const sectionSelect = document.getElementById('section');
    sections.forEach(sec => {
        const option = document.createElement('option');
        option.value = sec;
        option.textContent = sec;
        sectionSelect.appendChild(option);
    });
}

// Call the populate function when the page loads
window.onload = populateDropdowns;
