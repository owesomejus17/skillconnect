-- =====================================================
-- SkillConnect - Database Script (MySQL)
-- =====================================================
-- Note: The Spring Boot services also create these tables automatically
-- (spring.jpa.hibernate.ddl-auto=update). This script can be used to set up
-- the database manually and to add some sample courses for the demo.

CREATE DATABASE IF NOT EXISTS skillconnect_db;
USE skillconnect_db;

-- ---------- users (User Service) ----------
CREATE TABLE IF NOT EXISTS users (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    name     VARCHAR(255),
    email    VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    role     VARCHAR(255)
);

-- ---------- courses (Course Service) ----------
CREATE TABLE IF NOT EXISTS courses (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    category    VARCHAR(255) NOT NULL,
    description VARCHAR(1000),
    duration    VARCHAR(255) NOT NULL,
    trainer     VARCHAR(255) NOT NULL,
    fee         DOUBLE NOT NULL
);

-- ---------- enrollments (Enrollment Service) ----------
CREATE TABLE IF NOT EXISTS enrollments (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id      BIGINT,
    course_id       BIGINT,
    enrollment_date DATE,
    status          VARCHAR(255)
);

-- ---------- Sample data ----------
-- Default admin (email: admin@skillconnect.com, password: admin123)
-- The password is stored as a SHA-256 hash. The User Service also creates
-- this admin automatically on startup if it does not exist.
INSERT IGNORE INTO users (name, email, password, role) VALUES
('Admin', 'admin@skillconnect.com', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'ADMIN');

INSERT INTO courses (title, category, description, duration, trainer, fee) VALUES
('Java Programming Basics', 'Programming', 'Learn core Java concepts like variables, loops, OOP, collections and exception handling.', '6 weeks', 'Rahul Sharma', 2499),
('Spring Boot Microservices', 'Backend Development', 'Build REST APIs and microservices using Spring Boot and Spring Data JPA.', '8 weeks', 'Amit Kumar', 3999),
('React JS for Beginners', 'Web Development', 'Learn components, props, state, hooks, forms and routing in React.', '5 weeks', 'Priya Verma', 2999),
('MySQL Database Fundamentals', 'Database', 'Understand tables, keys, joins, and writing SQL queries.', '4 weeks', 'Neha Gupta', 1499),
('HTML and CSS Essentials', 'Web Development', 'Create clean and responsive web pages using HTML5 and CSS3.', '3 weeks', 'Sneha Patel', 999),
('Python for Data Analysis', 'Data Science', 'Use Python to clean, analyse and visualise data.', '6 weeks', 'Vikram Singh', 2799);
