<?php require __DIR__ . '/inc.php'; csrf_check(); $err='';
if($_SERVER['REQUEST_METHOD']==='POST'){
  if(($_SESSION['try']??0)>=5&&time()<($_SESSION['lock']??0)) $err='Terlalu banyak percobaan. Coba lagi 1 menit.';   // NFR keamanan
  else{
    $u=q('SELECT * FROM users WHERE email=?',[trim($_POST['email']??'')])->fetch();
    if($u&&$u['password_hash']&&password_verify($_POST['password']??'',$u['password_hash'])){
      session_regenerate_id(true);
      $_SESSION['user']=['id'=>$u['id'],'name'=>$u['name'],'role'=>$u['role']];$_SESSION['try']=0;logact('login');
      header('Location: index.php');exit;
    }
    $_SESSION['try']=($_SESSION['try']??0)+1;if($_SESSION['try']>=5)$_SESSION['lock']=time()+60;
    $err='Email atau password salah.';
  }
}
head('Login');?>
<div class="card" style="max-width:380px;margin:auto"><h2>Login</h2><?php if($err)echo '<p style="color:#b3372c">'.e($err).'</p>';?>
<form method="post"><?=csrf_field()?><input name="email" type="email" placeholder="Email" required style="width:95%"><input name="password" type="password" placeholder="Password" required style="width:95%"><button>Masuk</button></form>
<p><a href="register.php">Belum punya akun? Daftar sebagai pembeli</a></p></div><?php foot();
