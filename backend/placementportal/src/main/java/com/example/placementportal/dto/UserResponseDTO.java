package com.example.placementportal.dto;

public class UserResponseDTO {

    private Long id;
    private String name;
    private String email;
    private String role;
    private String resumePath;
    public UserResponseDTO(Long id, String name, String email, String role, String resumePath) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.resumePath = resumePath;
    }


    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getRole() { return role; }
    public String getResumePath() {
        return resumePath;
    }
}