<?php
include "db.php";

$name = $_POST['name'];
$email = $_POST['email'];

$sql = "INSERT INTO users (name, email) VALUES ('$name', '$email')";

if (mysqli_query($conn, $sql)) {
    echo "Данные успешно сохранены!";
} else {
    echo "Ошибка: " . mysqli_error($conn);
}
?>
