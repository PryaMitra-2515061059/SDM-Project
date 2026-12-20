<?php require __DIR__ . '/inc.php'; csrf_check(); if(user())logact('logout'); $_SESSION=[]; session_destroy(); header('Location: login.php');
