package com.example.placementportal.service;

import com.example.placementportal.dto.JobResponseDTO;
import com.example.placementportal.model.Job;
import com.example.placementportal.model.User;
import com.example.placementportal.repository.JobRepository;
import com.example.placementportal.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository; // 🔥 NEW

    public JobService(JobRepository jobRepository, UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    // Company adds a job
    public JobResponseDTO addJob(Job job) {

        // 🔥 FETCH company from DB (IMPORTANT FIX)
        Long companyId = job.getCompany().getId();

        User company = userRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        job.setCompany(company); // attach full object

        Job savedJob = jobRepository.save(job);

        return convertToDTO(savedJob);
    }

    // Students view all jobs
    public List<JobResponseDTO> getAllJobs() {

        return jobRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Company dashboard - see jobs posted by them
    public List<JobResponseDTO> getJobsByCompany(Long companyId) {

        return jobRepository.findByCompany_Id(companyId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Convert Job Entity → JobResponseDTO
    private JobResponseDTO convertToDTO(Job job) {

        String companyName = null;

        if (job.getCompany() != null) {
            companyName = job.getCompany().getName();
        }

        return new JobResponseDTO(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                companyName
        );
    }
}