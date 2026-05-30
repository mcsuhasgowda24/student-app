package com.student.portal.config;

import com.student.portal.model.Student;
import com.student.portal.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final StudentRepository studentRepository;

    @Autowired
    public DatabaseSeeder(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Only seed if the database is currently empty
        if (studentRepository.count() == 0) {
            System.out.println(">>> Database is empty. Seeding initial student records...");
            
            studentRepository.save(new Student(
                "STU-2026-0001", 
                "John Doe", 
                "john.doe@example.com", 
                "9876543210", 
                "Computer Science & Engineering", 
                "CSE", 
                "123 Main St, New York, NY"
            ));
            
            studentRepository.save(new Student(
                "STU-2026-0002", 
                "Jane Smith", 
                "jane.smith@example.com", 
                "9876543211", 
                "Data Science", 
                "CSE", 
                "456 Elm St, San Francisco, CA"
            ));
            
            studentRepository.save(new Student(
                "STU-2026-0003", 
                "Alex Johnson", 
                "alex.j@example.com", 
                "9876543212", 
                "Electrical Engineering", 
                "ECE", 
                "789 Oak Ave, Boston, MA"
            ));
            
            studentRepository.save(new Student(
                "STU-2026-0004", 
                "Sarah Williams", 
                "sarah.w@example.com", 
                "9876543213", 
                "Mechanical Engineering", 
                "ME", 
                "321 Pine Rd, Seattle, WA"
            ));
            
            studentRepository.save(new Student(
                "STU-2026-0005", 
                "Michael Brown", 
                "michael.b@example.com", 
                "9876543214", 
                "Business Administration", 
                "MBA", 
                "654 Maple Dr, Chicago, IL"
            ));
            
            System.out.println(">>> Database seeding completed successfully! loaded " + studentRepository.count() + " students.");
        } else {
            System.out.println(">>> Database already contains " + studentRepository.count() + " records. Skipping seeder.");
        }
    }
}
