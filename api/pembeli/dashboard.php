<?php require __DIR__ . '/../inc.php'; need('pembeli');
$me=q('SELECT name,phone,email,joined FROM users WHERE id=?',[user()['id']])->fetch();   // hanya data milik sendiri
$h=q('SELECT date,product,qty,amount FROM transactions WHERE user_id=? ORDER BY date DESC',[user()['id']])->fetchAll();
head('Dashboard Pembeli');?>
<div class="card"><h3>Halo, <?=e($me['name'])?></h3><p><?=e($me['phone'])?> · <?=e($me['email'])?> · bergabung <?=e($me['joined'])?></p>
<span class="stat"><b><?=count($h)?></b>kunjungan</span><span class="stat"><b><?=array_sum(array_column($h,'qty'))?></b>item</span><span class="stat"><b><?=rupiah(array_sum(array_column($h,'amount')))?></b>total belanja</span></div>
<div class="card"><h3>Riwayat Pembelian</h3><table><?php foreach($h as $r)echo '<tr><td>'.e($r['date']).'</td><td>'.e($r['product']).'</td><td>'.$r['qty'].' item</td><td>'.rupiah($r['amount']).'</td></tr>';if(!$h)echo '<tr><td>Belum ada pembelian.</td></tr>';?></table></div><?php foot();
