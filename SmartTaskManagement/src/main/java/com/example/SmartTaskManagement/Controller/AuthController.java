package com.example.SmartTaskManagement.Controller;


import com.example.SmartTaskManagement.DTO.LoginRequest;
import com.example.SmartTaskManagement.DTO.LoginResponse;
import com.example.SmartTaskManagement.DTO.Register;
import com.example.SmartTaskManagement.Service.AuthService;
import jakarta.persistence.GeneratedValue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/auth")
public class AuthController {


    @Autowired
    private AuthService service;

    @PostMapping("/register")
    public String register(@RequestBody Register regi){

        String str="";
        try{
            str=service.register(regi);
        }catch (Exception e){
            str=e.getMessage();
        }
        return str;
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        String token = service.login(request);

        return ResponseEntity.ok(token);
    }

}
