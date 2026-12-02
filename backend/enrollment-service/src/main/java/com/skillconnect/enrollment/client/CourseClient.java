package com.skillconnect.enrollment.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

/**
 * Talks to the Course Service using RestClient.
 * Used to make sure a course exists before a student enrolls in it.
 */
@Component
public class CourseClient {

    private final RestClient restClient;

    public CourseClient(@Value("${course.service.url}") String courseServiceUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(courseServiceUrl)
                .build();
    }

    public boolean courseExists(Long courseId) {
        try {
            restClient.get()
                    .uri("/api/courses/{id}", courseId)
                    .retrieve()
                    .toBodilessEntity();
            return true;
        } catch (HttpClientErrorException.NotFound e) {
            return false;
        }
    }
}
