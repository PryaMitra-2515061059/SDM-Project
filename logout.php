<?php require 'includes/functions.php';$_SESSION=[];session_destroy();session_start();flash('Kamu berhasil keluar.');go('index.php');
