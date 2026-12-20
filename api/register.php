<?php require __DIR__ . '/inc.php'; csrf_check(); $err='';
if($_SERVER['REQUEST_METHOD']==='POST'){
  $n=trim($_POST['name']);$p=trim($_POST['phone']);$em=trim($_POST['email']);$pw=$_POST['password'];
  if($n===''||!preg_match('/^[0-9+]{8,20}$/',$p)||!filter_var($em,FILTER_VALIDATE_EMAIL))$err='Nama, nomor WhatsApp, atau email tidak valid.';
  elseif(strlen($pw)<8)$err='Password minimal 8 karakter.';
  elseif($pw!==$_POST['confirm'])$err='Konfirmasi password tidak cocok.';
  else try{
    q("INSERT INTO users(name,phone,email,password_hash,role,joined) VALUES(?,?,?,?,'pembeli',CURDATE())",[$n,$p,$em,password_hash($pw,PASSWORD_BCRYPT)]);
    flash('Akun dibuat. Silakan login.');header('Location: login.php');exit;
  }catch(PDOException $x){$err='Email sudah terdaftar.';}
}
head('Daftar');?>
<div class="card" style="max-width:380px;margin:auto"><h2>Daftar Pembeli</h2><?php if($err)echo '<p style="color:#b3372c">'.e($err).'</p>';?>
<form method="post"><?=csrf_field()?><input name="name" placeholder="Nama lengkap" required style="width:95%"><input name="phone" placeholder="No WhatsApp" required style="width:95%"><input name="email" type="email" placeholder="Email" required style="width:95%"><input name="password" type="password" placeholder="Password (min. 8)" required style="width:95%"><input name="confirm" type="password" placeholder="Ulangi password" required style="width:95%"><button>Daftar</button></form></div><?php foot();
