<?php $pageTitle=$pageTitle??'Kopi Batin'; $active=$active??''; ?>
<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?=e($pageTitle)?> · Kopi Batin</title><link rel="stylesheet" href="assets/style.css"></head><body>
<header class="top"><a class="brand" href="index.php"><span class="logo">KB</span><span>Kopi Batin<small>Customer Information System</small></span></a><nav><a href="index.php">Beranda</a><?php if(user()): ?><?php if(user()['role']==='admin'): ?><a href="admin.php">Dashboard</a><?php else: ?><a href="akun.php">Akun Saya</a><?php endif; ?><span class="hello">Hai, <?=e(user()['name'])?></span><a class="btn outline" href="logout.php">Keluar</a><?php else: ?><a class="btn light" href="login.php">Login</a><?php endif; ?></nav></header>
<main class="container">
<?php if($m=flash()): ?><div class="alert success"><?=e($m)?></div><?php endif; ?>
