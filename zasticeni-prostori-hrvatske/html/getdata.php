<!DOCTYPE html>
<html>
<head>
<style>
table {
  width: 90%;
  border-collapse: collapse;
}

table, td, th {
  border: 1px solid black;
  padding: 5px;
}

th {text-align: left;}
</style>
</head>
<body>

<?php
$q = $_GET['q'];

$con = mysqli_connect('localhost','root','');
if (!$con) {
  die('Could not connect: ' . mysqli_error($con));
}

mysqli_select_db($con,"mojabaza");
$sql="SELECT zasticeni_prostori.naziv, zasticeni_prostori.lokacija, kategorije.naziv_kategorije, kategorije.namjena FROM zasticeni_prostori, kategorije WHERE zasticeni_prostori.kategorija = kategorije.id and zasticeni_prostori.naziv LIKE '%$q%'";


$result = mysqli_query($con, $sql);

echo "<table>
<tr>
<th>Naziv</th>
<th>Lokacija</th>
<th>Kategorija</th>
<th>Namjena</th>
</tr>";
while($row = mysqli_fetch_array($result)) {
  echo "<tr>";
  echo "<td>" . $row['naziv'] . "</td>";
  echo "<td>" . $row['lokacija'] . "</td>";
  echo "<td>" . $row['naziv_kategorije'] . "</td>";
  echo "<td>" . $row['namjena'] . "</td>";
  echo "</tr>";
}
echo "</table>";
mysqli_close($con);
?>
</body>
</html>