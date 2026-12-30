package com.vamsifoodexpress.service;

import com.vamsifoodexpress.dto.AuthRequest;
import com.vamsifoodexpress.dto.AuthResponse;
import com.vamsifoodexpress.dto.RegisterRequest;
import com.vamsifoodexpress.model.User;
import com.vamsifoodexpress.repository.UserRepository;
import com.vamsifoodexpress.security.JwtTokenProvider;
import com.vamsifoodexpress.security.UserPrincipal;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    
    public AuthService(AuthenticationManager authenticationManager, UserRepository userRepository, 
                      PasswordEncoder passwordEncoder, JwtTokenProvider tokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }
    
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setName(request.getName());
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());
        
        user = userRepository.save(user);
        
        String token = tokenProvider.generateToken(
            new UsernamePasswordAuthenticationToken(
                UserPrincipal.create(user), 
                null, 
                UserPrincipal.create(user).getAuthorities()
            )
        );
        
        return new AuthResponse(token, user.getId(), user.getEmail(), user.getName());
    }
    
    public AuthResponse login(AuthRequest request) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        String token = tokenProvider.generateToken(authentication);
        
        return new AuthResponse(token, userPrincipal.getId(), userPrincipal.getEmail(), userPrincipal.getName());
    }
}
