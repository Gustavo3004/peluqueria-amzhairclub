package com.jnarvaez.backend.model.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.jnarvaez.backend.exception.ResourceNotFoundException;
import com.jnarvaez.backend.model.dto.UsuarioDTO;
import com.jnarvaez.backend.model.entity.Rol;
import com.jnarvaez.backend.model.entity.Usuario;
import com.jnarvaez.backend.model.repository.RolRepository;
import com.jnarvaez.backend.model.repository.UsuarioRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public List<UsuarioDTO> listarTodos() {
        return usuarioRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public UsuarioDTO obtenerPorId(Long id) {
        return usuarioRepository.findById(id)
                .map(this::mapToDTO)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
    }

    @Override
    public UsuarioDTO crear(UsuarioDTO dto) {
        if (usuarioRepository.existsByCorreo(dto.getCorreo())) {
            throw new IllegalArgumentException("El correo ya está registrado");
        }
        Rol rol = rolRepository.findById(dto.getRolId())
                .orElseThrow(() -> new ResourceNotFoundException("Rol no encontrado"));

        Usuario usuario = Usuario.builder()
                .dni(dto.getDni())
                .nombres(dto.getNombres())
                .apellidos(dto.getApellidos())
                .telefono(dto.getTelefono())
                .correo(dto.getCorreo())
                .password(passwordEncoder.encode(dto.getPassword()))
                .activo(true)
                .rol(rol)
                .build();

        return mapToDTO(usuarioRepository.save(usuario));
    }

    @Override
    public UsuarioDTO actualizar(Long id, UsuarioDTO dto) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        Rol rol = rolRepository.findById(dto.getRolId())
                .orElseThrow(() -> new ResourceNotFoundException("Rol no encontrado"));

        usuario.setNombres(dto.getNombres());
        usuario.setRol(rol);

        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            usuario.setPassword(passwordEncoder.encode(dto.getPassword()));
        }

        return mapToDTO(usuarioRepository.save(usuario));
    }

    @Override
    public void cambiarEstado(Long id, Boolean estado) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        usuario.setActivo(estado);
        usuarioRepository.save(usuario);
    }

    private UsuarioDTO mapToDTO(Usuario u) {
        UsuarioDTO dto = new UsuarioDTO();
        dto.setId(u.getId());
        dto.setDni(u.getDni());
        dto.setNombres(u.getNombres());
        dto.setApellidos(u.getApellidos());
        dto.setTelefono(u.getTelefono());
        dto.setCorreo(u.getCorreo());
        dto.setActivo(u.getActivo());
        dto.setRolId(u.getRol().getId());
        dto.setNombreRol(u.getRol().getNombre());
        return dto;
    }
}