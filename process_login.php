<?php

include 'db_config.php';

header('Content-Type: application/json');


$id = $_POST['id'];
$password = $_POST['password'];
$user_type = $_POST['login_type'];

$stmt = $conn->prepare("SELECT password FROM users WHERE id = ? AND user_type = ?");
$stmt->bind_param("ss", $id, $user_type);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();

if ($row) {
    if ($password === $row['password']) {
        
        echo json_encode(['success' => true]);
    } else {
       
        echo json_encode(['success' => false, 'message' => 'Incorrect Id or password']);
    }
} else {

    echo json_encode(['success' => false, 'message' => 'Incorrect Id or password']);
}
$stmt->close();
$conn->close();
?>