package com.example.BusTopia.Controller;

import com.example.BusTopia.EmailService.EmailService;
import com.example.BusTopia.Repository.UserRepository;
import com.example.BusTopia.Tables.UserEntity;
import jakarta.servlet.http.HttpSession;
import org.mindrot.jbcrypt.BCrypt;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.net.http.HttpResponse;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")  //localhost:8080/api/auth
public class AuthController {

    @Autowired
    private  UserRepository users;

    @Autowired
    private EmailService emailService ;

    public static class RegisterReq {
        public String email;
        public String name;
        public String password;
        public String gender;
    }
    public static class LoginReq {
        public String email;
        public String password;
    }
    public static class AuthRes {
        public String status;
        public String email;
        public String name;
        public AuthRes(String status, String email, String name) {
            this.status = status; this.email = email; this.name = name;
        }
    }

    @PostMapping("/register")
    public AuthRes register(@RequestBody RegisterReq req, HttpSession session) {
        // manual input checks
        if (isBlank(req.email) || isBlank(req.name) || isBlank(req.password) || isBlank(req.gender)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "All fields (email, name, password, gender) are required");
        }
        users.findByEmail(req.email).ifPresent(u -> {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
        });

        UserEntity u = new UserEntity();
        u.setEmail(req.email.trim());
        u.setName(req.name.trim());
        u.setGender(req.gender.trim());
        u.setPasswordHash(BCrypt.hashpw(req.password, BCrypt.gensalt()));
        users.save(u);

        session.setAttribute("userId", u.getId());
        session.setAttribute("email", u.getEmail());
        session.setAttribute("name", u.getName());
        return new AuthRes("registered", u.getEmail(), u.getName());
    }

    @PostMapping("/login")        //api/auth/login
    public AuthRes login(@RequestBody LoginReq req, HttpSession session) {
        if (isBlank(req.email) || isBlank(req.password)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email and password are required");
        }

        UserEntity u = users.findByEmail(req.email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

        if (!BCrypt.checkpw(req.password, u.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }

        session.setAttribute("userId", u.getId());
        session.setAttribute("email", u.getEmail());
        session.setAttribute("name", u.getName());
        return new AuthRes("ok", u.getEmail(), u.getName());
    }

    @PostMapping("/user-logout")
    public AuthRes logout(HttpSession session) {
        // Check if user is logged in
        Object userIdObj = session.getAttribute("userId");
        String email = (String) session.getAttribute("email");
        String name = (String) session.getAttribute("name");
        
        if (userIdObj == null || email == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Not logged in");
        }
        
        // Invalidate the session
        session.invalidate();
        
        return new AuthRes("logged out", email, name != null ? name : "");
    }

    @GetMapping("/me")   //localhost:8080/api/auth/me
    public AuthRes getCurrentUser(HttpSession session) {
        Object userIdObj = session.getAttribute("userId");
        String email = (String) session.getAttribute("email");
        String name = (String) session.getAttribute("name");
        
        if (userIdObj == null || email == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Not logged in");
        }
        
        return new AuthRes("ok", email, name != null ? name : "");
    }

    @GetMapping("/forgot-password")   //api/auth/forgot-password
    public ResponseEntity<?> forgotPassword(@RequestParam String email){

        if(users.findByEmail(email).isEmpty()){
            return ResponseEntity.badRequest().build();
        }
        UserEntity user = users.findByEmail(email).get();
        String id = String.valueOf(UUID.randomUUID());
        user.setResetCode(id);
        users.save(user);
        String text = "To reset your password visit http://localhost:5173/reset-password/"+id;
        emailService.sendEmail(email , "Password Reset" , text);
        return ResponseEntity.ok("Password Reset Link Sent Successfully");
    }

    @GetMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestParam String id, @RequestParam String password){
        System.out.println(id);
        System.out.println(password);
        UserEntity user = users.findByResetCode(id);
        if(user == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        user.setPasswordHash(BCrypt.hashpw(password, BCrypt.gensalt()));
        user.setResetCode(null);
        users.save(user);
        return ResponseEntity.ok().build();
    }

    private boolean isBlank(String s) { return s == null || s.trim().isEmpty(); }
}