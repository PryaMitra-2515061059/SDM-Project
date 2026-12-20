<?php require __DIR__ . '/../inc.php'; need('admin'); csrf_check();
if(($_POST['aksi']??'')==='hapus'){q('DELETE FROM transactions WHERE id=?',[(int)$_POST['id']]);logact('hapus_transaksi',$_POST['id']);flash('Transaksi dihapus.');header('Location: riwayat.php');exit;}
$s=trim($_GET['q']??'');$per=$_GET['p']??'all';$prod=$_GET['produk']??'';[$f,$t]=period($per);
$w=['1=1'];$pr=[];
if($s!==''){$w[]='(u.name LIKE ? OR u.phone LIKE ? OR t.product LIKE ?)';array_push($pr,"%$s%","%$s%","%$s%");}
if($f){$w[]='t.date BETWEEN ? AND ?';array_push($pr,$f,$t);}
if($prod!==''){$w[]='t.product=?';$pr[]=$prod;}
$base='FROM transactions t JOIN users u ON u.id=t.user_id WHERE '.implode(' AND ',$w);
if(isset($_GET['export'])){   // FR ekspor CSV (semua hasil filter)
  header('Content-Type: text/csv; charset=utf-8');header('Content-Disposition: attachment; filename="riwayat-'.date('Y-m-d').'.csv"');
  $o=fopen('php://output','w');fwrite($o,"\xEF\xBB\xBF");fputcsv($o,['Tanggal','Pelanggan','WhatsApp','Produk','Jumlah','Total']);
  foreach(q("SELECT t.date,u.name,u.phone,t.product,t.qty,t.amount $base ORDER BY t.date DESC",$pr) as $r)fputcsv($o,array_map('safe',$r));
  logact('ekspor_riwayat');exit;
}
$sum=q("SELECT COUNT(*) n,COALESCE(SUM(t.amount),0) total $base",$pr)->fetch();
$size=20;$pages=max(1,(int)ceil($sum['n']/$size));$pg=min(max(1,(int)($_GET['hal']??1)),$pages);   // NFR performa: paginasi
$rows=q("SELECT t.id,t.date,u.name,u.phone,t.product,t.qty,t.amount $base ORDER BY t.date DESC,t.id DESC LIMIT $size OFFSET ".(($pg-1)*$size),$pr)->fetchAll();
$produk=q('SELECT DISTINCT product FROM transactions ORDER BY 1')->fetchAll(PDO::FETCH_COLUMN);
$qs=http_build_query(['q'=>$s,'p'=>$per,'produk'=>$prod]);
head('Riwayat Pembelian');?>
<div class="card"><form method="get"><input name="q" placeholder="Cari pelanggan/produk" value="<?=e($s)?>"><?=period_select($per)?>
<select name="produk"><option value="">Semua produk</option><?php foreach($produk as $x)echo '<option'.($x===$prod?' selected':'').'>'.e($x).'</option>';?></select><button>Filter</button> <a class="btn" href="?<?=$qs?>&export=1">Ekspor CSV</a></form>
<p><span class="stat"><b><?=$sum['n']?></b>transaksi</span><span class="stat"><b><?=rupiah($sum['total'])?></b>total</span></p>
<table><tr><th>Tanggal</th><th>Pelanggan</th><th>Produk</th><th>Qty</th><th>Total</th><th></th></tr>
<?php foreach($rows as $r):?><tr><td><?=e($r['date'])?></td><td><?=e($r['name'])?><br><small><?=e($r['phone'])?></small></td><td><?=e($r['product'])?></td><td><?=$r['qty']?></td><td><?=rupiah($r['amount'])?></td>
<td><form method="post" onsubmit="return confirm('Hapus transaksi ini?')"><?=csrf_field()?><input type="hidden" name="aksi" value="hapus"><input type="hidden" name="id" value="<?=$r['id']?>"><button class="red">Hapus</button></form></td></tr>
<?php endforeach; if(!$rows)echo '<tr><td colspan="6">Tidak ada transaksi.</td></tr>';?></table>
<p>Halaman <?=$pg?>/<?=$pages?> <?php if($pg>1)echo '<a href="?'.$qs.'&hal='.($pg-1).'">‹ Sebelumnya</a> ';if($pg<$pages)echo '<a href="?'.$qs.'&hal='.($pg+1).'">Berikutnya ›</a>';?></p></div><?php foot();
