<?php
$host = "sqlXXX.epizy.com"; // host из InfinityFree
$user = "epiz_XXXXXXXX";    // username
$pass = "your_password";    // пароль
$dbname = "epiz_XXXXXXXX_db"; // имя базы

$conn = mysqli_connect($host, $user, $pass, $dbname);

if (!$conn) {
    die("Ошибка подключения: " . mysqli_connect_error());
}
?>
