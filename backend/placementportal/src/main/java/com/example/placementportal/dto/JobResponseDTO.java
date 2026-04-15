package com.example.placementportal.dto;

public class JobResponseDTO {

    private Long id;
    private String title;
    private String description;
    private String companyName;

    public JobResponseDTO(Long id, String title, String description, String companyName) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.companyName = companyName;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getCompanyName() {
        return companyName;
    }
}