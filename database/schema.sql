-- Kopi Batin: skema MySQL/MariaDB + data contoh
CREATE DATABASE IF NOT EXISTS kopi_batin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kopi_batin;
DROP TABLE IF EXISTS activity_log; DROP TABLE IF EXISTS transactions; DROP TABLE IF EXISTS users;

CREATE TABLE users (                -- akun sekaligus data pelanggan
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(100) NULL UNIQUE,
  password_hash VARCHAR(255) NULL,  -- NULL = pelanggan tanpa akun
  role ENUM('admin','pembeli') NOT NULL DEFAULT 'pembeli',
  note VARCHAR(255) NULL,
  joined DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_role_name (role, name)
) ENGINE=InnoDB;

CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  date DATE NOT NULL,
  product VARCHAR(100) NOT NULL,
  qty INT NOT NULL CHECK (qty > 0),
  amount DECIMAL(12,0) NOT NULL CHECK (amount >= 0),
  created_by INT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_date (user_id, date),
  INDEX idx_date (date)
) ENGINE=InnoDB;

CREATE TABLE activity_log (          -- jejak audit
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  action VARCHAR(50) NOT NULL,
  detail VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Password semua akun contoh: Kopi#12345
INSERT INTO users (id,name,phone,email,password_hash,role,joined) VALUES
 (1,'Admin Kopi Batin','081200000001','admin@kopibatin.test','$2y$10$K5o42k.OGfbO0he38TfnFO9DDYBUaJHw7R7EtKOUSuiAZLnrmMXv6','admin',CURDATE()),
 (2,'Siti Rahma','081234567801','pembeli@kopibatin.test','$2y$10$K5o42k.OGfbO0he38TfnFO9DDYBUaJHw7R7EtKOUSuiAZLnrmMXv6','pembeli',CURDATE()),
 (3,'Budi Santoso','081234567802',NULL,NULL,'pembeli',CURDATE()),
 (4,'Dewi Lestari','081234567803',NULL,NULL,'pembeli',CURDATE());
INSERT INTO transactions (user_id,date,product,qty,amount) VALUES
 (2,CURDATE(),'Kopi Susu Batin',2,44000),
 (2,CURDATE()-INTERVAL 3 DAY,'Croissant Butter',1,20000),
 (3,CURDATE()-INTERVAL 1 DAY,'Americano',1,18000),
 (3,CURDATE()-INTERVAL 5 DAY,'Kopi Tubruk Lampung',3,45000),
 (4,CURDATE()-INTERVAL 2 DAY,'Matcha Latte',2,52000),
 (4,CURDATE()-INTERVAL 9 DAY,'Kopi Susu Batin',1,22000);

-- Penyimpanan sesi login (dibutuhkan saat deploy serverless di Vercel)
CREATE TABLE IF NOT EXISTS sessions (id VARCHAR(128) PRIMARY KEY, data TEXT NOT NULL, ts INT NOT NULL) ENGINE=InnoDB;
