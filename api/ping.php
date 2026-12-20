<?php // Uji deploy: buka /api/ping.php lalu HAPUS file ini setelah berhasil.
echo 'pdo_mysql: '.(extension_loaded('pdo_mysql')?'ada':'TIDAK ADA').PHP_EOL;
require __DIR__.'/inc.php'; echo 'database + sesi: OK';
