package com.jnarvaez.backend.model.service;

import java.util.List;

import com.jnarvaez.backend.model.dto.UsuarioDTO;

public interface UsuarioService {
    List<UsuarioDTO> listarTodos();
    UsuarioDTO obtenerPorId(Long id);
    UsuarioDTO crear(UsuarioDTO dto);
    UsuarioDTO actualizar(Long id, UsuarioDTO dto);
    void cambiarEstado(Long id, Boolean estado);
}
