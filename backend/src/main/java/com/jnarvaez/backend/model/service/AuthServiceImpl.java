package com.jnarvaez.backend.model.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

import com.jnarvaez.backend.config.JwtService;
import com.jnarvaez.backend.model.dto.AuthRequestDTO;
import com.jnarvaez.backend.model.dto.AuthResponseDTO;
import com.jnarvaez.backend.model.entity.Usuario;
import com.jnarvaez.backend.model.repository.UsuarioRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor 
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository usuarioRepository;
    private final JwtService jwtService;

    @Override
    public AuthResponseDTO login(AuthRequestDTO request) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getCorreo(), request.getPassword())
        );

        Usuario usuario = usuarioRepository.findByCorreo(request.getCorreo())
            .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado"));
        
        String jwtToken = jwtService.generateToken(usuario);

        return AuthResponseDTO.builder().token(jwtToken).correo(usuario.getCorreo())
            .nombres(usuario.getNombres()).apellidos(usuario.getApellidos()).rol(usuario.getRol().getNombre()).build();
    }
}
