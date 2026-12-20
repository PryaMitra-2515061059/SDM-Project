<?php require __DIR__ . '/inc.php';
$u=user();header('Location: '.BASE.(!$u?'/login.php':($u['role']==='admin'?'/admin/pelanggan.php':'/pembeli/dashboard.php')));
