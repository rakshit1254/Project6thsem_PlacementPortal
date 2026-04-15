package com.example.placementportal.repository;

import com.example.placementportal.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    // 🔥 NEW METHOD
    // Get all jobs posted by a company
    List<Job> findByCompany_Id(Long companyId);

}