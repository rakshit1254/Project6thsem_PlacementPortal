package com.example.placementportal.dto;

public class ApplicationResponseDTO {

    private Long id;
    private String status;
    private String resumeUrl;
    private UserResponseDTO user;
    private JobResponseDTO job;

    public ApplicationResponseDTO(Long id, String status, UserResponseDTO user, JobResponseDTO job, String resumeUrl) {
        this.id = id;
        this.status = status;
        this.user = user;
        this.job = job;
        this.resumeUrl = resumeUrl;
    }

    public Long getId() {
        return id;
    }

    public String getStatus() {
        return status;
    }

    public UserResponseDTO getUser() {
        return user;
    }

    public JobResponseDTO getJob() {
        return job;
    }
    public String getResumeUrl() {
        return resumeUrl;
    }
}