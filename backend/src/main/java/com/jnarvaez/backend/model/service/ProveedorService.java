package com.jnarvaez.backend.model.service;

import java.util.List;

import com.jnarvaez.backend.model.dto.ProveedorDTO;

public interface ProveedorService {
    List<ProveedorDTO> listarTodos();
    ProveedorDTO obtenerPorId(Long id);
    ProveedorDTO crear(ProveedorDTO dto);
    ProveedorDTO actualizar(Long id, ProveedorDTO dto);
    void eliminar(Long id);
}
