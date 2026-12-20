-- IMPORT FILE INI KE DATABASE `defaultdb` DI AIVEN (BUKAN KE DATABASE BARU).\n-- Jalankan satu kali pada database kosong.\n\nCREATE TABLE users (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 email VARCHAR(120) NOT NULL UNIQUE,
 password VARCHAR(255) NOT NULL,
 role ENUM('admin','pembeli') NOT NULL DEFAULT 'pembeli',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE customers (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NULL UNIQUE,
 name VARCHAR(100) NOT NULL,
 phone VARCHAR(25) NOT NULL,
 email VARCHAR(120) NULL,
 joined DATE NOT NULL,
 note TEXT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_customer_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE transactions (
 id INT AUTO_INCREMENT PRIMARY KEY,
 customer_id INT NOT NULL,
 transaction_date DATE NOT NULL,
 product VARCHAR(120) NOT NULL,
 qty INT NOT NULL DEFAULT 1,
 amount DECIMAL(14,2) NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_transaction_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE settings (
 setting_key VARCHAR(60) PRIMARY KEY,
 setting_value VARCHAR(255) NOT NULL
) ENGINE=InnoDB;
INSERT INTO settings(setting_key,setting_value) VALUES
('nama_usaha','Kopi Batin'),('ri_page_size','20'),('lap_detail_limit','100')
ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value);

-- Akun admin awal: admin@kopibatin.test / Admin12345! (hash diverifikasi)
INSERT INTO users(name,email,password,role) VALUES
('Administrator','admin@kopibatin.test','$2y$12$ZJ9VcFwUqky0TFp6/Z869OEGnZcJoQmd0vFAvpHDzYmeE9ZknROie','admin');
