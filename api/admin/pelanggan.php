<?php require __DIR__ . '/../inc.php'; need('admin'); csrf_check();
$a=$_POST['aksi']??'';
if($a==='simpan'){
  $id=(int)$_POST['id'];$n=trim($_POST['name']);$p=trim($_POST['phone']);$em=trim($_POST['email'])?:null;$no=trim($_POST['note']);
  if($n===''||$p===''||($em&&!filter_var($em,FILTER_VALIDATE_EMAIL)))flash('Data tidak valid.');
  else try{
    if($id){q("UPDATE users SET name=?,phone=?,email=?,note=? WHERE id=? AND role='pembeli'",[$n,$p,$em,$no,$id]);logact('edit_pelanggan',$n);}
    else{q("INSERT INTO users(name,phone,email,note,role,joined) VALUES(?,?,?,?,'pembeli',CURDATE())",[$n,$p,$em,$no]);logact('tambah_pelanggan',$n);}
    flash('Pelanggan disimpan.');
  }catch(PDOException $x){flash('Gagal: email sudah dipakai.');}
  header('Location: pelanggan.php');exit;
}
if($a==='hapus'){q("DELETE FROM users WHERE id=? AND role='pembeli'",[(int)$_POST['id']]);logact('hapus_pelanggan',$_POST['id']);flash('Pelanggan dihapus.');header('Location: pelanggan.php');exit;}
if($a==='trx'){
  $qty=(int)$_POST['qty'];$amt=(int)$_POST['amount'];$d=$_POST['date'];$pr=trim($_POST['product']);
  if($qty<1||$amt<0||$pr===''||!strtotime($d))flash('Data transaksi tidak valid.');
  else{q('INSERT INTO transactions(user_id,date,product,qty,amount,created_by) VALUES(?,?,?,?,?,?)',[(int)$_POST['uid'],$d,$pr,$qty,$amt,user()['id']]);logact('tambah_transaksi',$pr);flash('Transaksi dicatat.');}
  header('Location: pelanggan.php');exit;
}
$s=trim($_GET['q']??'');$ord=['nama'=>'u.name','kunjungan'=>'visits DESC','belanja'=>'spend DESC','terakhir'=>'last DESC'][$_GET['urut']??'']??'u.name';
$rows=q("SELECT u.*,COUNT(t.id) visits,COALESCE(SUM(t.qty),0) items,COALESCE(SUM(t.amount),0) spend,MAX(t.date) last
 FROM users u LEFT JOIN transactions t ON t.user_id=u.id WHERE u.role='pembeli' AND (u.name LIKE ? OR u.phone LIKE ?) GROUP BY u.id ORDER BY $ord",["%$s%","%$s%"])->fetchAll();
$ed=isset($_GET['edit'])?q("SELECT * FROM users WHERE id=? AND role='pembeli'",[(int)$_GET['edit']])->fetch():null;
head('Data Pelanggan');?>
<div class="card"><h3><?=$ed?'Edit':'Tambah'?> Pelanggan</h3><form method="post"><?=csrf_field()?><input type="hidden" name="aksi" value="simpan"><input type="hidden" name="id" value="<?=$ed['id']??0?>">
<input name="name" placeholder="Nama" value="<?=e($ed['name']??'')?>" required><input name="phone" placeholder="No WhatsApp" value="<?=e($ed['phone']??'')?>" required><input name="email" type="email" placeholder="Email (opsional)" value="<?=e($ed['email']??'')?>"><input name="note" placeholder="Catatan" value="<?=e($ed['note']??'')?>"><button>Simpan</button></form></div>
<div class="card"><h3>Catat Transaksi</h3><form method="post"><?=csrf_field()?><input type="hidden" name="aksi" value="trx"><select name="uid"><?php foreach($rows as $r)echo '<option value="'.$r['id'].'">'.e($r['name']).'</option>';?></select>
<input type="date" name="date" value="<?=date('Y-m-d')?>" required><input name="product" placeholder="Produk" required><input type="number" name="qty" value="1" min="1" style="width:70px"><input type="number" name="amount" placeholder="Total (Rp)" min="0" required><button>Catat</button></form></div>
<div class="card"><form method="get"><input name="q" placeholder="Cari nama/WA" value="<?=e($s)?>"><select name="urut"><option value="nama">Nama</option><option value="kunjungan">Kunjungan</option><option value="belanja">Belanja</option><option value="terakhir">Terakhir</option></select><button>Cari</button></form>
<table><tr><th>Pelanggan</th><th>Kunjungan</th><th>Item</th><th>Total</th><th>Terakhir</th><th>Akun</th><th></th></tr>
<?php foreach($rows as $r):?><tr><td><b><?=e($r['name'])?></b><br><small><?=e($r['phone'])?></small></td><td><?=$r['visits']?></td><td><?=$r['items']?></td><td><?=rupiah($r['spend'])?></td><td><?=e($r['last']??'-')?></td><td><?=$r['password_hash']?'Terdaftar':'Tanpa akun'?></td>
<td><a class="btn" href="?edit=<?=$r['id']?>">Edit</a> <form method="post" style="display:inline" onsubmit="return confirm('Hapus pelanggan beserta transaksinya?')"><?=csrf_field()?><input type="hidden" name="aksi" value="hapus"><input type="hidden" name="id" value="<?=$r['id']?>"><button class="red">Hapus</button></form></td></tr>
<?php endforeach; if(!$rows)echo '<tr><td colspan="7">Belum ada data.</td></tr>';?></table></div><?php foot();
