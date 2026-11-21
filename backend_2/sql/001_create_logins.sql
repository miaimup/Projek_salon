-- Jalankan setelah disetujui tim. BACKUP database terlebih dahulu.
-- (Opsional, hanya jika tabel lama memang tidak dipakai lagi)
-- DROP TABLE IF EXISTS forum;

CREATE TABLE IF NOT EXISTS logins (
    id_login INT NOT NULL AUTO_INCREMENT,
    id_user INT NOT NULL,
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'PELANGGAN',
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id_login),
    UNIQUE KEY uq_logins_id_user (id_user),
    CONSTRAINT fk_logins_users
        FOREIGN KEY (id_user) REFERENCES users(id_user)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
