package com.jnarvaez.backend.model.service;

import java.util.List;

import com.jnarvaez.backend.model.dto.ProductoDTO;

public interface ProductoService {
    List<ProductoDTO> listarTodos();
    ProductoDTO obtenerPorId(Long id);
    ProductoDTO crear (ProductoDTO dto);
    ProductoDTO actualizar(Long id, ProductoDTO dto);
    void eliminar(Long id);
}
