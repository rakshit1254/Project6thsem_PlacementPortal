package com.example.placementportal.repository;

import com.example.placementportal.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    // Get all applicants for a specific job
    List<Application> findByJob_Id(Long jobId);

    // Check if student already applied
    boolean existsByUser_IdAndJob_Id(Long userId, Long jobId);

    // 🔥 NEW METHOD
    // Get all jobs applied by a student
    List<Application> findByUser_Id(Long userId);

}