package com.student.portal.repository;

import com.student.portal.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Search by Student ID or Name (case-insensitive)
    List<Student> findByStudentIdContainingIgnoreCaseOrFullNameContainingIgnoreCase(String studentId, String fullName);

    // Check for existence of unique fields (useful for custom validation responses)
    Optional<Student> findByStudentId(String studentId);
    Optional<Student> findByEmailId(String emailId);
    Optional<Student> findByPhoneNumber(String phoneNumber);
}
