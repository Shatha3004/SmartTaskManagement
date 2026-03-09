package com.example.SmartTaskManagement.DTO;

import lombok.Data;
import java.time.LocalDate;

@Data
public class CreateTask {


    private String title;
    private String description;
    private String priority;
    private String status;
    private LocalDate due;
}
