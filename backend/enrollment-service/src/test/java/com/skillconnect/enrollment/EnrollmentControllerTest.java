package com.skillconnect.enrollment;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillconnect.enrollment.controller.EnrollmentController;
import com.skillconnect.enrollment.dto.EnrollmentRequest;
import com.skillconnect.enrollment.exception.AlreadyEnrolledException;
import com.skillconnect.enrollment.model.Enrollment;
import com.skillconnect.enrollment.service.EnrollmentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(EnrollmentController.class)
class EnrollmentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private EnrollmentService enrollmentService;

    @Test
    void enroll_shouldReturn201() throws Exception {
        Enrollment saved = new Enrollment(2L, 1L, LocalDate.of(2026, 12, 1), "ENROLLED");
        saved.setId(1L);
        when(enrollmentService.enrollStudent(any(EnrollmentRequest.class))).thenReturn(saved);

        mockMvc.perform(post("/api/enrollments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new EnrollmentRequest(2L, 1L))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("ENROLLED"))
                .andExpect(jsonPath("$.enrollmentDate").value("2026-12-01"));
    }

    @Test
    void enroll_twice_shouldReturn409() throws Exception {
        when(enrollmentService.enrollStudent(any(EnrollmentRequest.class)))
                .thenThrow(new AlreadyEnrolledException("You are already enrolled in this course"));

        mockMvc.perform(post("/api/enrollments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new EnrollmentRequest(2L, 1L))))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("You are already enrolled in this course"));
    }

    @Test
    void enroll_withoutCourseId_shouldReturn400() throws Exception {
        mockMvc.perform(post("/api/enrollments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentId\": 2}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Course id is required"));
    }

    @Test
    void getEnrollmentsByStudent_shouldReturnList() throws Exception {
        Enrollment e1 = new Enrollment(2L, 1L, LocalDate.now(), "ENROLLED");
        when(enrollmentService.getEnrollmentsByStudent(2L)).thenReturn(List.of(e1));

        mockMvc.perform(get("/api/enrollments/student/2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].courseId").value(1));
    }
}
