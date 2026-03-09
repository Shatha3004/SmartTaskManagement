package com.example.SmartTaskManagement.Service;

import com.example.SmartTaskManagement.DTO.CreateTask;
import com.example.SmartTaskManagement.Model.Task;
import com.example.SmartTaskManagement.Model.user;
import com.example.SmartTaskManagement.Repository.TaskRepo;
import com.example.SmartTaskManagement.Repository.userRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepo taskrepo;
    @Autowired
    private userRepo userrepo;

    public List<Task> getTask(){

        String email = (String) SecurityContextHolder
                        .getContext()
                        .getAuthentication()
                        .getPrincipal();

        return taskrepo.findByUserEmail(email);
    }

    public Task createTask(CreateTask request){

        String email = (String) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        user user = userrepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Task task=new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setStatus(request.getStatus());
        task.setDue(request.getDue());

        task.setUser(user);

        return taskrepo.save(task);
    }


    public Task updateTask(Integer id, CreateTask request) {

        Task task = taskrepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setStatus(request.getStatus());
        task.setDue(request.getDue());

        return taskrepo.save(task);
    }

    public List<Task> deleteTask(Integer id) {

        Task task = taskrepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        taskrepo.delete(task);

        String email = (String) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        return taskrepo.findByUserEmail(email);

    }

    public Task markTaskComplete(Integer id) {

        Task task = taskrepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setStatus("completed");

        return taskrepo.save(task);
    }

    public List<Task> getTaskByCustom(String status,String priority){

        String email = (String) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        if(status!=null && priority!=null){
            return taskrepo.findByUserEmailAndStatusAndPriority(email,status,priority);
        }

        if(status!=null){
            return taskrepo.findByUserEmailAndStatus(email,status);
        }

        if(priority!=null){
            return taskrepo.findByUserEmailAndPriority(email,status);
        }

            return taskrepo.findByUserEmail(email);
    }
}
