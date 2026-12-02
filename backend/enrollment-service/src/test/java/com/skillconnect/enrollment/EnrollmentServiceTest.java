package com.skillconnect.enrollment;

import com.skillconnect.enrollment.client.CourseClient;
import com.skillconnect.enrollment.dto.EnrollmentRequest;
import com.skillconnect.enrollment.exception.AlreadyEnrolledException;
import com.skillconnect.enrollment.exception.ResourceNotFoundException;
import com.skillconnect.enrollment.model.Enrollment;
import com.skillconnect.enrollment.repository.EnrollmentRepository;
import com.skillconnect.enrollment.service.EnrollmentService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EnrollmentServiceTest {

    @Mock
    private EnrollmentRepository enrollmentRepository;

    @Mock
    private CourseClient courseClient;

    @InjectMocks
    private EnrollmentService enrollmentService;

    @Test
    void enrollStudent_shouldSaveEnrollment() {
        EnrollmentRequest request = new EnrollmentRequest(2L, 1L);
        when(courseClient.courseExists(1L)).thenReturn(true);
        when(enrollmentRepository.existsByStudentIdAndCourseId(2L, 1L)).thenReturn(false);
        when(enrollmentRepository.save(any(Enrollment.class))).thenAnswer(invocation -> {
            Enrollment saved = invocation.getArgument(0);
            saved.setId(10L);
            return saved;
        });

        Enrollment result = enrollmentService.enrollStudent(request);

        assertEquals(10L, result.getId());
        assertEquals(2L, result.getStudentId());
        assertEquals(1L, result.getCourseId());
        assertEquals("ENROLLED", result.getStatus());
        assertEquals(LocalDate.now(), result.getEnrollmentDate());
    }

    @Test
    void enrollStudent_shouldFail_whenAlreadyEnrolled() {
        EnrollmentRequest request = new EnrollmentRequest(2L, 1L);
        when(courseClient.courseExists(1L)).thenReturn(true);
        when(enrollmentRepository.existsByStudentIdAndCourseId(2L, 1L)).thenReturn(true);

        assertThrows(AlreadyEnrolledException.class, () -> enrollmentService.enrollStudent(request));
        verify(enrollmentRepository, never()).save(any(Enrollment.class));
    }

    @Test
    void enrollStudent_shouldFail_whenCourseDoesNotExist() {
        EnrollmentRequest request = new EnrollmentRequest(2L, 99L);
        when(courseClient.courseExists(99L)).thenReturn(false);

        assertThrows(ResourceNotFoundException.class, () -> enrollmentService.enrollStudent(request));
        verify(enrollmentRepository, never()).save(any(Enrollment.class));
    }

    @Test
    void getEnrollmentsByStudent_shouldReturnList() {
        Enrollment e1 = new Enrollment(2L, 1L, LocalDate.now(), "ENROLLED");
        Enrollment e2 = new Enrollment(2L, 3L, LocalDate.now(), "ENROLLED");
        when(enrollmentRepository.findByStudentId(2L)).thenReturn(List.of(e1, e2));

        List<Enrollment> result = enrollmentService.getEnrollmentsByStudent(2L);

        assertEquals(2, result.size());
    }
}
