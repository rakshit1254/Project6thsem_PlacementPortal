package com.example.placementportal.service;

import com.example.placementportal.dto.ApplicationResponseDTO;
import com.example.placementportal.dto.JobResponseDTO;
import com.example.placementportal.dto.UserResponseDTO;
import com.example.placementportal.enums.ApplicationStatus;
import com.example.placementportal.model.Application;
import com.example.placementportal.model.Job;
import com.example.placementportal.model.User;
import com.example.placementportal.repository.ApplicationRepository;
import com.example.placementportal.repository.JobRepository;
import com.example.placementportal.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.nio.file.Paths;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final JobRepository jobRepository;

    public ApplicationService(ApplicationRepository applicationRepository,
                              UserRepository userRepository,
                              JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
    }

    public ApplicationResponseDTO apply(Long userId, Long jobId) {
        if (applicationRepository.existsByUser_IdAndJob_Id(userId, jobId)) {
            throw new RuntimeException("You have already applied to this job.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        Application application = new Application(user, job);
        application.setStatus(ApplicationStatus.APPLIED);
        application.setResumeUrl(user.getResumeUrl()); // Use user's resume if exists

        Application savedApplication = applicationRepository.save(application);
        return convertToDTO(savedApplication);
    }

    public List<ApplicationResponseDTO> getApplicantsDTO(Long jobId) {
        List<Application> applications = applicationRepository.findByJob_Id(jobId);
        return applications.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ApplicationResponseDTO updateApplicationStatus(Long applicationId, ApplicationStatus status) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(status);
        Application updatedApplication = applicationRepository.save(application);
        return convertToDTO(updatedApplication);
    }

    public List<ApplicationResponseDTO> getApplicationsByStudent(Long userId) {
        List<Application> applications = applicationRepository.findByUser_Id(userId);
        return applications.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private ApplicationResponseDTO convertToDTO(Application application) {
        User user = application.getUser();
        Job job = application.getJob();

        UserResponseDTO userDTO = new UserResponseDTO(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name(),
                user.getResumeUrl() // Fixed: use resumeUrl from User
        );

        String companyName = null;
        if (job.getCompany() != null) companyName = job.getCompany().getName();

        JobResponseDTO jobDTO = new JobResponseDTO(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                companyName
        );

        return new ApplicationResponseDTO(
                application.getId(),
                application.getStatus().name(),
                userDTO,
                jobDTO,
                application.getResumeUrl()
        );
    }

    public ApplicationResponseDTO applyWithResume(Long userId, Long jobId, String relativePath) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Always update user's resume
        user.setResumeUrl(relativePath);
        userRepository.save(user);

        if (applicationRepository.existsByUser_IdAndJob_Id(userId, jobId)) {
            throw new RuntimeException("Already applied");
        }

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        Application app = new Application(user, job);
        app.setStatus(ApplicationStatus.APPLIED);

        // Make sure application itself has resume URL
        app.setResumeUrl(relativePath);

        Application saved = applicationRepository.save(app);
        return convertToDTO(saved);
    }
}