package com.skillconnect.course;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillconnect.course.controller.CourseController;
import com.skillconnect.course.exception.ResourceNotFoundException;
import com.skillconnect.course.model.Course;
import com.skillconnect.course.service.CourseService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(CourseController.class)
class CourseControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private CourseService courseService;

    @Test
    void createCourse_shouldReturn201() throws Exception {
        Course request = new Course("Java Basics", "Programming", "Intro to Java", "4 weeks", "Rahul Sharma", 1999.0);
        Course saved = new Course("Java Basics", "Programming", "Intro to Java", "4 weeks", "Rahul Sharma", 1999.0);
        saved.setId(1L);
        when(courseService.addCourse(any(Course.class))).thenReturn(saved);

        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("Java Basics"));
    }

    @Test
    void createCourse_withMissingFields_shouldReturn400() throws Exception {
        Course request = new Course("", "", "", "", "", -10.0);

        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").exists());
    }

    @Test
    void getCourseById_shouldReturnCourse() throws Exception {
        Course course = new Course("React JS", "Web Development", "Learn React", "6 weeks", "Priya Verma", 2499.0);
        course.setId(5L);
        when(courseService.getCourseById(5L)).thenReturn(course);

        mockMvc.perform(get("/api/courses/5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("React JS"))
                .andExpect(jsonPath("$.trainer").value("Priya Verma"));
    }

    @Test
    void getCourseById_whenMissing_shouldReturn404() throws Exception {
        when(courseService.getCourseById(50L)).thenThrow(new ResourceNotFoundException("Course not found with id 50"));

        mockMvc.perform(get("/api/courses/50"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Course not found with id 50"));
    }

    @Test
    void getAllCourses_shouldReturnList() throws Exception {
        Course c1 = new Course("Java Basics", "Programming", "desc", "4 weeks", "Rahul Sharma", 1999.0);
        Course c2 = new Course("SQL for Beginners", "Database", "desc", "3 weeks", "Neha Gupta", 999.0);
        when(courseService.getAllCourses()).thenReturn(List.of(c1, c2));

        mockMvc.perform(get("/api/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }
}
