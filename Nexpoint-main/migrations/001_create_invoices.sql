-- Migration: create invoices table

CREATE TABLE IF NOT EXISTS invoices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  store_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  items TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

-- Counter table for sequential order numbering
-- Stores the next order number to use (e.g., 100000000001)
CREATE TABLE IF NOT EXISTS order_counter (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  next_order_num INTEGER NOT NULL DEFAULT 100000000000
);

-- Initialize counter if not present
INSERT OR IGNORE INTO order_counter (id, next_order_num) VALUES (1, 100000000000);
