package com.skillconnect.course;

import com.skillconnect.course.exception.ResourceNotFoundException;
import com.skillconnect.course.model.Course;
import com.skillconnect.course.repository.CourseRepository;
import com.skillconnect.course.service.CourseService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    @Test
    void addCourse_shouldSaveCourse() {
        Course course = new Course("Java Basics", "Programming", "Intro to Java", "4 weeks", "Rahul Sharma", 1999.0);
        when(courseRepository.save(any(Course.class))).thenAnswer(invocation -> {
            Course saved = invocation.getArgument(0);
            saved.setId(1L);
            return saved;
        });

        Course result = courseService.addCourse(course);

        assertEquals(1L, result.getId());
        assertEquals("Java Basics", result.getTitle());
        verify(courseRepository).save(course);
    }

    @Test
    void getCourseById_shouldReturnCourse_whenFound() {
        Course course = new Course("React JS", "Web Development", "Learn React", "6 weeks", "Priya Verma", 2499.0);
        course.setId(2L);
        when(courseRepository.findById(2L)).thenReturn(Optional.of(course));

        Course result = courseService.getCourseById(2L);

        assertEquals("React JS", result.getTitle());
    }

    @Test
    void getCourseById_shouldThrowException_whenNotFound() {
        when(courseRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> courseService.getCourseById(99L));
    }

    @Test
    void updateCourse_shouldChangeFields() {
        Course existing = new Course("Old Title", "Programming", "desc", "2 weeks", "Trainer A", 500.0);
        existing.setId(3L);
        Course updated = new Course("New Title", "Programming", "new desc", "3 weeks", "Trainer B", 800.0);
        when(courseRepository.findById(3L)).thenReturn(Optional.of(existing));
        when(courseRepository.save(any(Course.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Course result = courseService.updateCourse(3L, updated);

        assertEquals("New Title", result.getTitle());
        assertEquals("Trainer B", result.getTrainer());
        assertEquals(800.0, result.getFee());
    }

    @Test
    void searchCourses_shouldSearchByTitleOrCategory() {
        Course course = new Course("Spring Boot", "Backend", "desc", "5 weeks", "Amit Kumar", 2999.0);
        when(courseRepository.findByTitleContainingIgnoreCaseOrCategoryContainingIgnoreCase("spring", "spring"))
                .thenReturn(List.of(course));

        List<Course> result = courseService.searchCourses(" spring ");

        assertEquals(1, result.size());
        assertEquals("Spring Boot", result.get(0).getTitle());
    }
}
