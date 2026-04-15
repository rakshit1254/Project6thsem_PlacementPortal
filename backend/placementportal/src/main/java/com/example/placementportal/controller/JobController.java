package com.example.placementportal.controller;

import com.example.placementportal.dto.JobResponseDTO;
import com.example.placementportal.model.Job;
import com.example.placementportal.service.JobService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    // Company adds job
    @PostMapping("/add")
    public JobResponseDTO addJob(@RequestBody Job job) {
        return jobService.addJob(job);
    }

    // Students view all jobs
    @GetMapping("/all")
    public List<JobResponseDTO> getAllJobs() {
        return jobService.getAllJobs();
    }

    // Company dashboard - see jobs posted by them
    @GetMapping("/company/{companyId}")
    public List<JobResponseDTO> getJobsByCompany(@PathVariable Long companyId) {
        return jobService.getJobsByCompany(companyId);
    }
}