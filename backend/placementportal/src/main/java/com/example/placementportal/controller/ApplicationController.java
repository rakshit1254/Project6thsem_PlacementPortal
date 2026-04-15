package com.example.placementportal.controller;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.ResponseEntity;
import java.io.File;
import java.io.IOException;
import com.example.placementportal.dto.ApplicationResponseDTO;
import com.example.placementportal.enums.ApplicationStatus;
import com.example.placementportal.service.ApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/apply")
    public ResponseEntity<?> apply(
            @RequestParam Long userId,
            @RequestParam Long jobId,
            @RequestParam("file") MultipartFile file
    ) {
        try {
            String uploadDir = System.getProperty("user.dir") + "/uploads/resumes/";
            File dir = new File(uploadDir);
            if (!dir.exists()) dir.mkdirs();

            String fileName = userId + "_" + jobId + "_" + file.getOriginalFilename();
            String filePath = uploadDir + fileName;

            file.transferTo(new File(filePath));

            // Pass relative path
            String relativePath = "uploads/resumes/" + fileName;

            return ResponseEntity.ok(applicationService.applyWithResume(userId, jobId, relativePath));
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error uploading resume");
        }
    }

    // 🔥 FIXED API (IMPORTANT)
    // Company sees applicants for a job (SAFE RESPONSE)
    @GetMapping("/job/{jobId}")
    public List<ApplicationResponseDTO> getApplicants(@PathVariable Long jobId) {
        return applicationService.getApplicantsDTO(jobId);
    }
    // Student can see all jobs they applied to
    @GetMapping("/student/{userId}")
    public List<ApplicationResponseDTO> getApplicationsByStudent(@PathVariable Long userId) {
        return applicationService.getApplicationsByStudent(userId);
    }

    // Company accepts application
    @PutMapping("/{id}/accept")
    public ApplicationResponseDTO acceptApplication(@PathVariable Long id) {
        return applicationService.updateApplicationStatus(id, ApplicationStatus.ACCEPTED);
    }

    // Company rejects application
    @PutMapping("/{id}/reject")
    public ApplicationResponseDTO rejectApplication(@PathVariable Long id) {
        return applicationService.updateApplicationStatus(id, ApplicationStatus.REJECTED);
    }
}