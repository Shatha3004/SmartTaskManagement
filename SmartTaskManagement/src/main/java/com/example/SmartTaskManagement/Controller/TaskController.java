package com.example.SmartTaskManagement.Controller;


import com.example.SmartTaskManagement.DTO.CreateTask;
import com.example.SmartTaskManagement.Model.Task;
import com.example.SmartTaskManagement.Service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class TaskController {

    @Autowired
    private TaskService service;


    @GetMapping("/tasks")
    public List<Task> tasks(){
        return service.getTask();
    }

    @PostMapping("/add/tasks")
    public Task addTask(@RequestBody CreateTask request){
        return service.createTask(request);
    }

    @PutMapping("/tasks/{id}")
    public Task updateTask(@PathVariable Integer id,
                           @RequestBody CreateTask request) {
        return service.updateTask(id, request);
    }

    @DeleteMapping("/tasks/{id}")
    public List<Task> deleteTask(@PathVariable Integer id) {

        return service.deleteTask(id);
    }

    @PatchMapping("/tasks/{id}/complete")
    public Task completeTask(@PathVariable Integer id) {

        return service.markTaskComplete(id);
    }

    @GetMapping("/tasks/custom")
    public List<Task> getTasks(@RequestParam(required = false) String status, @RequestParam(required = false) String priority) {
        return service.getTaskByCustom(status, priority);
    }
}
