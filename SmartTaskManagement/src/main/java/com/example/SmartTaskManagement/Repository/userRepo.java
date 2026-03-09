package com.example.SmartTaskManagement.Repository;

import com.example.SmartTaskManagement.Model.user;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface userRepo extends JpaRepository<user,Integer> {

    Optional<user> findByEmail(String email);

}










//      List<user> findByemail(String email);   we can user list for safety concern we use optional
//                                              because it handles null value