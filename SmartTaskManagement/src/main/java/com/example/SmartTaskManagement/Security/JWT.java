package com.example.SmartTaskManagement.Security;


import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.stereotype.Component;

import java.util.Date;


@Component
public class JWT {

    private final String secretkey="ZFxMiO4T2ic0MYM9yALaKOB4mf2rFjQhFfiYrIdvyDr";

    public String genetrateToken(String email){

        return Jwts.builder()
                .setSubject(email)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis()+ 86400000))
                .signWith(SignatureAlgorithm.HS256, secretkey)
                .compact();
    }

    public String extractemail(String Token){

        return Jwts.parser()
                .setSigningKey(secretkey)
                .parseClaimsJws(Token)
                .getBody()
                .getSubject();
    }

    public boolean validateToken(String Token){

        try{
            Jwts.parser().setSigningKey(secretkey).parseClaimsJws(Token);
            return true;
        }catch (Exception e){
            return false;
        }
    }
}
