package com.example.SmartTaskManagement.Repository;

import com.example.SmartTaskManagement.Model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepo extends JpaRepository<Task,Integer> {

    List<Task> findByUserEmail(String email);

    List<Task> findByUserEmailAndStatus(String email, String status);

    List<Task> findByUserEmailAndPriority(String email, String priority);

    List<Task> findByUserEmailAndStatusAndPriority(String email, String status, String priority);
}
