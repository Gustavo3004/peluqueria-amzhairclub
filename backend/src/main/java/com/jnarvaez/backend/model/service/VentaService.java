package com.jnarvaez.backend.model.service;

import java.util.List;

import com.jnarvaez.backend.model.dto.VentaDTO;
import com.jnarvaez.backend.model.dto.VentaResponseDTO;

public interface VentaService {
    VentaResponseDTO registrarVenta(VentaDTO dto, String correoUsuario);
    List<VentaResponseDTO> listarVentas();
    VentaResponseDTO obtenerPorId(Long id);
}
