ALTER TABLE users
  ADD COLUMN email VARCHAR(254) NULL,
  ADD COLUMN phone VARCHAR(32) NULL,
  ADD COLUMN customer_type VARCHAR(20) NULL;

CREATE UNIQUE INDEX uq_users_email ON users (email);
