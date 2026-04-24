<?php
$nombre = htmlspecialchars($_POST['nombre']);
$edad = (int)$_POST['edad'];

echo "<h2>Datos Recibidos</h2>";
echo "Nombre: " . $nombre . "<br>";
echo "Edad: " . $edad;
?>