package com.example.SmartTaskManagement.Service;


import com.example.SmartTaskManagement.DTO.LoginRequest;
import com.example.SmartTaskManagement.DTO.LoginResponse;
import com.example.SmartTaskManagement.DTO.Register;
import com.example.SmartTaskManagement.Model.user;
import com.example.SmartTaskManagement.Repository.userRepo;
import com.example.SmartTaskManagement.Security.JWT;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private userRepo Repo;
    @Autowired
    private BCryptPasswordEncoder passwordEncoder;
    @Autowired
    private JWT jwtToken;


/////////////////////////////  Register the user ///////////////////////////////////////////

    public String register(Register regi){
        user u=new user();
        u.setUsername(regi.getUsername());
        u.setPassword(passwordEncoder.encode(regi.getPassword()));
        u.setEmail(regi.getEmail());

        if(Repo.findByEmail(u.getEmail()).isPresent()){
            throw new RuntimeException("Email is already there try with another");
        }

        Repo.save(u);

        return "Register Successfully";
    }


///////////////////////////  Login authentication /////////////////////////////////

    public String login(LoginRequest req){

        user u= Repo.findByEmail(req.getEmail()).orElseThrow( () -> new RuntimeException("User Not found"));

        if(!passwordEncoder.matches(req.getPassword(), u.getPassword())){
            throw new RuntimeException("Invalid Password");
        }

        return jwtToken.genetrateToken(u.getEmail());

    }
}
