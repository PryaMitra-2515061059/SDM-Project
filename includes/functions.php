<?php
if (session_status() === PHP_SESSION_NONE) session_start();
function e($v){ return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); }
function rupiah($n){ return 'Rp'.number_format((float)$n,0,',','.'); }
function go($url='index.php'){ header("Location: $url"); exit; }
function user(){ return $_SESSION['user'] ?? null; }
function require_login(){ if(!user()) go('login.php'); }
function require_admin(){ require_login(); if(user()['role']!=='admin'){ http_response_code(403); exit('Akses hanya untuk admin.'); } }
function flash($msg=null){ if($msg!==null){$_SESSION['flash']=$msg;return;} $m=$_SESSION['flash']??'';unset($_SESSION['flash']);return $m; }
function setting($pdo,$key,$default=''){ $s=$pdo->prepare('SELECT setting_value FROM settings WHERE setting_key=?');$s->execute([$key]);return $s->fetchColumn() ?: $default; }
function date_id($date){ return $date ? date('d M Y',strtotime($date)) : '-'; }
