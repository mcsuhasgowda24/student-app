package com.student.portal.service;

import com.student.portal.model.Student;
import com.student.portal.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    @Autowired
    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public Student addStudent(Student student) {
        // Business validation for unique constraints
        if (studentRepository.findByStudentId(student.getStudentId()).isPresent()) {
            throw new IllegalArgumentException("Student ID '" + student.getStudentId() + "' already exists.");
        }
        if (studentRepository.findByEmailId(student.getEmailId()).isPresent()) {
            throw new IllegalArgumentException("Email ID '" + student.getEmailId() + "' is already registered.");
        }
        if (studentRepository.findByPhoneNumber(student.getPhoneNumber()).isPresent()) {
            throw new IllegalArgumentException("Phone number '" + student.getPhoneNumber() + "' is already registered.");
        }
        return studentRepository.save(student);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Student> searchStudents(String query) {
        if (query == null || query.trim().isEmpty()) {
            return studentRepository.findAll();
        }
        return studentRepository.findByStudentIdContainingIgnoreCaseOrFullNameContainingIgnoreCase(query, query);
    }

    @Override
    @Transactional(readOnly = true)
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Student with ID " + id + " not found."));
    }

    @Override
    public Student updateStudent(Long id, Student studentDetails) {
        Student existingStudent = getStudentById(id);

        // Validate unique studentId change
        if (!existingStudent.getStudentId().equals(studentDetails.getStudentId())) {
            if (studentRepository.findByStudentId(studentDetails.getStudentId()).isPresent()) {
                throw new IllegalArgumentException("Student ID '" + studentDetails.getStudentId() + "' is already taken.");
            }
            existingStudent.setStudentId(studentDetails.getStudentId());
        }

        // Validate unique email change
        if (!existingStudent.getEmailId().equalsIgnoreCase(studentDetails.getEmailId())) {
            if (studentRepository.findByEmailId(studentDetails.getEmailId()).isPresent()) {
                throw new IllegalArgumentException("Email ID '" + studentDetails.getEmailId() + "' is already taken.");
            }
            existingStudent.setEmailId(studentDetails.getEmailId());
        }

        // Validate unique phone change
        if (!existingStudent.getPhoneNumber().equals(studentDetails.getPhoneNumber())) {
            if (studentRepository.findByPhoneNumber(studentDetails.getPhoneNumber()).isPresent()) {
                throw new IllegalArgumentException("Phone number '" + studentDetails.getPhoneNumber() + "' is already taken.");
            }
            existingStudent.setPhoneNumber(studentDetails.getPhoneNumber());
        }

        // Update other fields
        existingStudent.setFullName(studentDetails.getFullName());
        existingStudent.setCourseName(studentDetails.getCourseName());
        existingStudent.setDepartment(studentDetails.getDepartment());
        existingStudent.setAddress(studentDetails.getAddress());

        return studentRepository.save(existingStudent);
    }

    @Override
    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        studentRepository.delete(student);
    }
}
