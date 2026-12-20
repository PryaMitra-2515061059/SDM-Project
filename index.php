<?php
require 'config/database.php';require 'includes/functions.php';
$menus=[['Kopi','☕','Kopi Susu Batin','Espresso, susu segar, dan gula aren racikan khas.',22000],['Kopi','☕','Americano','Espresso dengan air panas, ringan dan bersih.',18000],['Kopi','☕','Cappuccino','Espresso, susu hangat, dan foam lembut.',24000],['Kopi','☕','Kopi Tubruk Lampung','Robusta Lampung diseduh secara tradisional.',15000],['Non-Kopi','🍵','Matcha Latte','Matcha dan susu dengan rasa manis seimbang.',26000],['Non-Kopi','🍫','Cokelat Panas','Cokelat pekat dengan susu hangat.',22000],['Non-Kopi','🍋','Lemon Tea','Teh segar dengan perasan lemon.',16000],['Makanan','🥐','Croissant Butter','Renyah di luar dan lembut di dalam.',20000],['Makanan','🍞','Roti Bakar Cokelat Keju','Roti bakar dengan cokelat dan keju.',18000],['Makanan','🍰','Cheesecake','Cheesecake lembut untuk teman minum kopi.',28000]];
$cat=$_GET['kategori']??'Semua';$pageTitle='Beranda';require 'includes/header.php';
?>
<section class="hero"><h1>Secangkir hangat,<br>sepenuh hati.</h1><p>Selamat datang di Kopi Batin. Temukan minuman dan makanan favoritmu, nikmati suasana hangat di setiap kunjungan.</p><a class="btn light" href="#menu">Jelajahi Menu ↓</a></section>
<div class="section-title" id="menu"><div><h2>Menu Kopi Batin</h2><div class="muted">Pilihan rasa untuk menemani harimu.</div></div></div>
<div class="tabs"><?php foreach(['Semua','Kopi','Non-Kopi','Makanan'] as $c):?><a class="tab <?=$cat===$c?'active':''?>" href="?kategori=<?=urlencode($c)?>#menu"><?=e($c)?></a><?php endforeach;?></div>
<div class="grid"><?php foreach($menus as $m):if($cat!=='Semua'&&$cat!==$m[0])continue;?><article class="menu-card"><div class="menu-ico"><?=$m[1]?></div><h3><?=e($m[2])?></h3><p><?=e($m[3])?></p><div class="price"><?=rupiah($m[4])?></div></article><?php endforeach;?></div>
<?php if(!user()):?><div class="card" style="padding:24px;text-align:center;margin-top:28px"><h3>Sudah menjadi pelanggan Kopi Batin?</h3><p class="muted">Login untuk melihat profil dan riwayat pembelianmu.</p><a class="btn" href="login.php">Login / Daftar</a></div><?php endif; ?>
<?php require 'includes/footer.php';?>
