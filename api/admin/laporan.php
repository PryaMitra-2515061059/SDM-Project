<?php require __DIR__ . '/../inc.php'; need('admin');
$per=$_GET['p']??'all';[$f,$t]=period($per);$w=$f?'WHERE t.date BETWEEN ? AND ?':'';$pr=$f?[$f,$t]:[];
// Seluruh agregasi dikerjakan di SQL (COUNT, SUM, GROUP BY)
$s=q("SELECT COUNT(*) n,COALESCE(SUM(t.amount),0) total,COUNT(DISTINCT t.user_id) aktif FROM transactions t $w",$pr)->fetch();
$tp=q("SELECT t.product,SUM(t.qty) qty,SUM(t.amount) rev FROM transactions t $w GROUP BY t.product ORDER BY rev DESC LIMIT 5",$pr)->fetchAll();
$tc=q("SELECT u.name,COUNT(*) n,SUM(t.amount) spend FROM transactions t JOIN users u ON u.id=t.user_id $w GROUP BY u.id,u.name ORDER BY spend DESC LIMIT 5",$pr)->fetchAll();
$tr=q("SELECT t.date,SUM(t.amount) rev FROM transactions t $w GROUP BY t.date ORDER BY t.date DESC LIMIT 14",$pr)->fetchAll();
head('Laporan');?>
<div class="card"><form method="get"><?=period_select($per)?><button>Tampilkan</button></form>
<span class="stat"><b><?=rupiah($s['total'])?></b>pendapatan</span><span class="stat"><b><?=$s['n']?></b>transaksi</span><span class="stat"><b><?=rupiah($s['n']?round($s['total']/$s['n']):0)?></b>rata-rata</span><span class="stat"><b><?=$s['aktif']?></b>pelanggan aktif</span></div>
<div class="card"><h3>Produk Terlaris</h3><table><?php foreach($tp as $r)echo '<tr><td>'.e($r['product']).'</td><td>'.$r['qty'].' terjual</td><td>'.rupiah($r['rev']).'</td></tr>';?></table></div>
<div class="card"><h3>Pelanggan Terbesar</h3><table><?php foreach($tc as $r)echo '<tr><td>'.e($r['name']).'</td><td>'.$r['n'].' transaksi</td><td>'.rupiah($r['spend']).'</td></tr>';?></table></div>
<div class="card"><h3>Pendapatan Harian (14 hari terakhir)</h3><table><?php foreach($tr as $r)echo '<tr><td>'.e($r['date']).'</td><td>'.rupiah($r['rev']).'</td></tr>';?></table></div><?php foot();
