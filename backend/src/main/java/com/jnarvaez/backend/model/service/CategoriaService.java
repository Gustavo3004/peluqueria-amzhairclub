package com.jnarvaez.backend.model.service;

import java.util.List;

import com.jnarvaez.backend.model.dto.CategoriaDTO;

public interface CategoriaService {
    List<CategoriaDTO> listarTodas();
    CategoriaDTO obtenerPorId(Long id);
    CategoriaDTO crear(CategoriaDTO dto);
    CategoriaDTO actualizar(Long id, CategoriaDTO dto);
    void eliminar(Long id);
}
