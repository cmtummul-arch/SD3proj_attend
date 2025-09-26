<?php

include 'db_config.php';
header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);

if (isset($data['image_data']) && isset($data['department']) && isset($data['faculty']) && isset($data['course']) && isset($data['section'])) {
    $imageData = $data['image_data'];
    $department = $data['department'];
    $faculty = $data['faculty'];
    $course = $data['course'];
    $section = $data['section'];
    $imageData = str_replace('data:image/png;base64,', '', $imageData);
    $imageData = base64_decode($imageData);
    $fileName = 'attendance_' . uniqid() . '.jpg';
    $filePath = 'attendance_images/' . $fileName;

    if (!is_dir('attendance_images')) {
        mkdir('attendance_images', 0777, true);
    }

    if (file_put_contents($filePath, $imageData)) {
        $stmt = $conn->prepare("INSERT INTO attendance (timestamp, department, faculty, course, section, image_file, status) VALUES (NOW(), ?, ?, ?, ?, ?, 'recorded')");
        $stmt->bind_param("sssss", $department, $faculty, $course, $section, $fileName);

        if ($stmt->execute()) {
           
            echo json_encode(['success' => true, 'message' => 'Attendance Recorded Successfully']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Database Fault: ' . $stmt->error]);
        }

        $stmt->close();
    } else {

        echo json_encode(['success' => false, 'message' => 'Failed to save image']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Send incomplete data']);
}
?>