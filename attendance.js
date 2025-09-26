async function startCamera() {
    const video = document.getElementById('videoFeed');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        console.error("Failed to access camera: ", err);
        alert("Allow access to the camera.");
    }
}


function getQueryParams() {
    const params = {};
    window.location.search.substring(1).split('&').forEach(param => {
        const pair = param.split('=');
        params[pair[0]] = decodeURIComponent(pair[1]);
    });
    return params;
}

document.getElementById('recordAttendance').addEventListener('click', () => {
    const video = document.getElementById('videoFeed');
    const canvas = document.getElementById('canvas');
    const context = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL('image/png');

    const classData = getQueryParams();

    const dataToSend = {
        image_data: imageData,
        department: classData.department,
        faculty: classData.faculty,
        course: classData.course,
        section: classData.section
    };
    fetch('attendance.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSend)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("Attendance recorded successfully!");
            window.location.href = 'dashboard.html';
        } else {
            alert("Failed to record attendance: " + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was a problem recording attendance.।');
    });
});

window.onload = startCamera;