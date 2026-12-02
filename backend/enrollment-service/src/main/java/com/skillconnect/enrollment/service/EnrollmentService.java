package com.skillconnect.enrollment.service;

import com.skillconnect.enrollment.client.CourseClient;
import com.skillconnect.enrollment.dto.EnrollmentRequest;
import com.skillconnect.enrollment.exception.AlreadyEnrolledException;
import com.skillconnect.enrollment.exception.ResourceNotFoundException;
import com.skillconnect.enrollment.model.Enrollment;
import com.skillconnect.enrollment.repository.EnrollmentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseClient courseClient;

    public EnrollmentService(EnrollmentRepository enrollmentRepository, CourseClient courseClient) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseClient = courseClient;
    }

    public Enrollment enrollStudent(EnrollmentRequest request) {
        // 1. check with Course Service that the course exists
        if (!courseClient.courseExists(request.getCourseId())) {
            throw new ResourceNotFoundException("Course not found with id " + request.getCourseId());
        }

        // 2. student should not enroll twice in the same course
        if (isAlreadyEnrolled(request.getStudentId(), request.getCourseId())) {
            throw new AlreadyEnrolledException("You are already enrolled in this course");
        }

        // 3. save the enrollment
        Enrollment enrollment = new Enrollment(
                request.getStudentId(),
                request.getCourseId(),
                LocalDate.now(),
                "ENROLLED"
        );
        return enrollmentRepository.save(enrollment);
    }

    public List<Enrollment> getEnrollmentsByStudent(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId);
    }

    public boolean isAlreadyEnrolled(Long studentId, Long courseId) {
        return enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId);
    }
}
