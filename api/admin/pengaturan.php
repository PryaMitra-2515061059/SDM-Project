<?php require __DIR__ . '/../inc.php'; need('admin'); csrf_check();
if($_SERVER['REQUEST_METHOD']==='POST'){
  $u=q('SELECT password_hash FROM users WHERE id=?',[user()['id']])->fetch();$n=$_POST['new'];
  if(!password_verify($_POST['old'],$u['password_hash']))flash('Password saat ini salah.');
  elseif(strlen($n)<8||$n!==$_POST['confirm'])flash('Password baru minimal 8 karakter dan harus sama dengan konfirmasi.');
  else{q('UPDATE users SET password_hash=? WHERE id=?',[password_hash($n,PASSWORD_BCRYPT),user()['id']]);logact('ganti_password');flash('Password diubah.');}
  header('Location: pengaturan.php');exit;
}
$log=q('SELECT l.created_at,l.action,l.detail,u.name FROM activity_log l LEFT JOIN users u ON u.id=l.user_id ORDER BY l.id DESC LIMIT 10')->fetchAll();
head('Pengaturan');?>
<div class="card"><h3>Ganti Password</h3><form method="post"><?=csrf_field()?><input type="password" name="old" placeholder="Password saat ini" required><input type="password" name="new" placeholder="Password baru" required><input type="password" name="confirm" placeholder="Konfirmasi" required><button>Simpan</button></form></div>
<div class="card"><h3>Log Aktivitas Terakhir</h3><table><?php foreach($log as $l)echo '<tr><td>'.e($l['created_at']).'</td><td>'.e($l['name']??'-').'</td><td>'.e($l['action']).'</td><td>'.e($l['detail']).'</td></tr>';?></table></div><?php foot();
