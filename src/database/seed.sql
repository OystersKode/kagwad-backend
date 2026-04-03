-- Optional: Insert dummy admin for testing
-- PASSWORD: adminpassword (hashed: $2b$10$tM2M7t5rTzV3v9QzV9vTze6qG9p4/6p4u6u6u6u6u6u6u6u6u6u6) 
-- Note: Replace with actual hash after implementing bcrypt
INSERT INTO admins (id, username, password_hash, village_name) 
VALUES ('admin-uuid-1', 'admin', '$2b$10$K7Z6Y5X4W3V2U1T0S9R8Q7P6O5N4M3L2K1J0I9H8G7F6E5D4C3B2', 'Kopargaon');

-- Insert dummy news
INSERT INTO news (id, title, content, header_image_url, created_by, scheduled_at)
VALUES 
(UUID(), 'Water Supply Alert', 'Water supply will be closed tomorrow for maintenance in the main canal.', 'https://res.cloudinary.com/demo/image/upload/sample.jpg', 'admin-uuid-1', CURRENT_TIMESTAMP),
(UUID(), 'Gram Panchayat Meeting', 'Monthly meeting of Gram Panchayat scheduled for this Sunday at 10 AM.', 'https://res.cloudinary.com/demo/image/upload/sample.jpg', 'admin-uuid-1', CURRENT_TIMESTAMP),
(UUID(), 'Free Health Checkup', 'Free health checkup camp for all citizens in the local primary school on Monday.', 'https://res.cloudinary.com/demo/image/upload/sample.jpg', 'admin-uuid-1', CURRENT_TIMESTAMP);
