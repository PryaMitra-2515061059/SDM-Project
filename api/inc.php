<?php
// inc.php — konfigurasi (dari environment variable), koneksi PDO, sesi di database, helper & layout
define('DB_HOST',getenv('DB_HOST')?:'127.0.0.1'); define('DB_PORT',getenv('DB_PORT')?:'3306');
define('DB_NAME',getenv('DB_NAME')?:'kopi_batin'); define('DB_USER',getenv('DB_USER')?:'root');
define('DB_PASS',getenv('DB_PASS')?:'');
// Di Vercel aplikasi berjalan di root domain. APP_BASE hanya diisi jika memang memakai subfolder.
$baseEnv=getenv('APP_BASE'); define('BASE',$baseEnv!==false?rtrim($baseEnv,'/'):'');
date_default_timezone_set('Asia/Jakarta');
$opt=[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false];
if(getenv('DB_SSL_CA'))$opt[PDO::MYSQL_ATTR_SSL_CA]=__DIR__.'/'.getenv('DB_SSL_CA');   // bila penyedia MySQL mewajibkan SSL
try{$pdo=new PDO('mysql:host='.DB_HOST.';port='.DB_PORT.';dbname='.DB_NAME.';charset=utf8mb4',DB_USER,DB_PASS,$opt);}
catch(PDOException $x){http_response_code(500);exit('Koneksi database gagal. Periksa environment variable DB_*.');}

class DbSession implements SessionHandlerInterface{   // serverless: sesi file tidak bertahan antar-request
  function __construct(private PDO $p){}
  function open($a,$b):bool{return true;} function close():bool{return true;}
  function read($id):string|false{$s=$this->p->prepare('SELECT data FROM sessions WHERE id=? AND ts>?');$s->execute([$id,time()-7200]);return (string)$s->fetchColumn();}
  function write($id,$d):bool{$this->p->prepare('REPLACE INTO sessions(id,data,ts) VALUES(?,?,?)')->execute([$id,$d,time()]);return true;}
  function destroy($id):bool{$this->p->prepare('DELETE FROM sessions WHERE id=?')->execute([$id]);return true;}
  function gc($m):int|false{$this->p->prepare('DELETE FROM sessions WHERE ts<?')->execute([time()-7200]);return 1;}
}
// Cookie sesi harus secure pada deployment HTTPS, termasuk saat berjalan di Vercel.
$isHttps=(!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off')||($_SERVER['HTTP_X_FORWARDED_PROTO']??'')==='https';
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','secure'=>$isHttps]);
session_set_save_handler(new DbSession($pdo),true);
session_start();

function e($s){return htmlspecialchars((string)$s,ENT_QUOTES,'UTF-8');}           // anti XSS
function rupiah($n){return 'Rp '.number_format((float)$n,0,',','.');}
function q($sql,$p=[]){global $pdo;$s=$pdo->prepare($sql);$s->execute($p);return $s;} // prepared statement
function csrf_field(){return '<input type="hidden" name="csrf" value="'.($_SESSION['csrf']??=bin2hex(random_bytes(16))).'">';}
function csrf_check(){if($_SERVER['REQUEST_METHOD']==='POST'&&!hash_equals($_SESSION['csrf']??'',$_POST['csrf']??'')){http_response_code(419);exit('Token CSRF tidak valid');}}
function flash($m=null){if($m!==null){$_SESSION['flash']=$m;return;}$f=$_SESSION['flash']??'';unset($_SESSION['flash']);return $f;}
function user(){return $_SESSION['user']??null;}
function need($role){$u=user();if(!$u){header('Location: '.BASE.'/login.php');exit;}if($u['role']!==$role){http_response_code(403);exit('Akses ditolak (403)');}}
function logact($a,$d=''){q('INSERT INTO activity_log(user_id,action,detail) VALUES(?,?,?)',[user()['id']??null,$a,$d]);}
function safe($v){return preg_match('/^[=+\-@\t\r]/',(string)$v)?"'".$v:$v;}        // anti CSV injection
function period($p){$t=date('Y-m-d');return match($p){'today'=>[$t,$t],'7d'=>[date('Y-m-d',strtotime('-6 days')),$t],'30d'=>[date('Y-m-d',strtotime('-29 days')),$t],'month'=>[date('Y-m-01'),$t],default=>[null,null]};}
function period_select($c){$o=['all'=>'Semua waktu','today'=>'Hari ini','7d'=>'7 hari','30d'=>'30 hari','month'=>'Bulan ini'];$h='<select name="p">';foreach($o as $k=>$v)$h.='<option value="'.$k.'"'.($k===$c?' selected':'').'>'.$v.'</option>';return $h.'</select>';}

function head($t){$u=user();$b=BASE;?>
<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?=e($t)?> · Kopi Batin</title>
<style>body{font:15px system-ui,sans-serif;margin:0;background:#f6f1ea;color:#2b211a}nav{background:#4a2c1a;padding:10px 16px;display:flex;gap:14px;flex-wrap:wrap;align-items:center}nav a{color:#f6e7d4;text-decoration:none}nav b{color:#fff;margin-right:auto}nav form{margin:0}main{max-width:1000px;margin:16px auto;padding:0 12px}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #eadfd2;text-align:left}.card{background:#fff;padding:14px;border-radius:8px;margin-bottom:14px;overflow-x:auto}input,select,button{padding:7px;margin:2px;font:inherit}button,.btn{background:#7a4a2a;color:#fff;border:0;border-radius:5px;cursor:pointer;text-decoration:none;padding:7px 12px}.red{background:#b3372c}.msg{background:#e6f4e6;padding:8px;border-radius:5px;margin-bottom:10px}.stat{display:inline-block;margin-right:24px}.stat b{font-size:1.3em;display:block}</style>
<nav><b>☕ Kopi Batin</b>
<?php if(!$u):?><a href="<?=$b?>/login.php">Login</a><a href="<?=$b?>/register.php">Daftar</a>
<?php elseif($u['role']==='admin'):?><a href="<?=$b?>/admin/pelanggan.php">Pelanggan</a><a href="<?=$b?>/admin/riwayat.php">Riwayat</a><a href="<?=$b?>/admin/laporan.php">Laporan</a><a href="<?=$b?>/admin/pengaturan.php">Pengaturan</a>
<?php else:?><a href="<?=$b?>/pembeli/dashboard.php">Dashboard</a><?php endif;?>
<?php if($u):?><form method="post" action="<?=$b?>/logout.php"><?=csrf_field()?><button class="red">Keluar (<?=e($u['name'])?>)</button></form><?php endif;?></nav>
<main><?php if($m=flash())echo '<div class="msg">'.e($m).'</div>';}
function foot(){echo '</main></html>';}
