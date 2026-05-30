-- ==========================================
-- Student Management Portal - Database Script
-- ==========================================

-- 1. Create Database if not exists
CREATE DATABASE IF NOT EXISTS student_portal;
USE student_portal;

-- 2. Create students table
CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email_id VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(15) UNIQUE NOT NULL,
    course_name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    address VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Seed initial student records
INSERT INTO students (student_id, full_name, email_id, phone_number, course_name, department, address) VALUES
('STU-2026-0001', 'John Doe', 'john.doe@example.com', '9876543210', 'Computer Science & Engineering', 'CSE', '123 Main St, New York, NY'),
('STU-2026-0002', 'Jane Smith', 'jane.smith@example.com', '9876543211', 'Data Science', 'CSE', '456 Elm St, San Francisco, CA'),
('STU-2026-0003', 'Alex Johnson', 'alex.j@example.com', '9876543212', 'Electrical Engineering', 'ECE', '789 Oak Ave, Boston, MA'),
('STU-2026-0004', 'Sarah Williams', 'sarah.w@example.com', '9876543213', 'Mechanical Engineering', 'ME', '321 Pine Rd, Seattle, WA'),
('STU-2026-0005', 'Michael Brown', 'michael.b@example.com', '9876543214', 'Business Administration', 'MBA', '654 Maple Dr, Chicago, IL')
ON DUPLICATE KEY UPDATE student_id=student_id;
