-- Seed initial student records (only insert if table is empty or ignoring duplicates)
INSERT IGNORE INTO students (id, student_id, full_name, email_id, phone_number, course_name, department, address) VALUES
(1, 'STU-2026-0001', 'John Doe', 'john.doe@example.com', '9876543210', 'Computer Science & Engineering', 'CSE', '123 Main St, New York, NY'),
(2, 'STU-2026-0002', 'Jane Smith', 'jane.smith@example.com', '9876543211', 'Data Science', 'CSE', '456 Elm St, San Francisco, CA'),
(3, 'STU-2026-0003', 'Alex Johnson', 'alex.j@example.com', '9876543212', 'Electrical Engineering', 'ECE', '789 Oak Ave, Boston, MA'),
(4, 'STU-2026-0004', 'Sarah Williams', 'sarah.w@example.com', '9876543213', 'Mechanical Engineering', 'ME', '321 Pine Rd, Seattle, WA'),
(5, 'STU-2026-0005', 'Michael Brown', 'michael.b@example.com', '9876543214', 'Business Administration', 'MBA', '654 Maple Dr, Chicago, IL');
