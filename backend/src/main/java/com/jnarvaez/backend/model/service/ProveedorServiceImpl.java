package com.jnarvaez.backend.model.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.jnarvaez.backend.exception.ResourceNotFoundException;
import com.jnarvaez.backend.model.dto.ProveedorDTO;
import com.jnarvaez.backend.model.entity.Proveedor;
import com.jnarvaez.backend.model.repository.ProveedorRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProveedorServiceImpl implements ProveedorService {

    private final ProveedorRepository proveedorRepository;

    @Override
    public List<ProveedorDTO> listarTodos() {
        return proveedorRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public ProveedorDTO obtenerPorId(Long id) {
        return proveedorRepository.findById(id)
                .map(this::mapToDTO)
                .orElseThrow(() -> new ResourceNotFoundException("Proveedor no encontrado"));
    }

    @Override
    public ProveedorDTO crear(ProveedorDTO dto) {
        if (proveedorRepository.existsByNombre(dto.getNombre())) {
            throw new IllegalArgumentException("Ya existe un proveedor con ese nombre");
        }
        Proveedor p = Proveedor.builder()
                .nombre(dto.getNombre())
                .contacto(dto.getContacto())
                .telefono(dto.getTelefono())
                .email(dto.getEmail())
                .activo(true)
                .build();
        return mapToDTO(proveedorRepository.save(p));
    }

    @Override
    public ProveedorDTO actualizar(Long id, ProveedorDTO dto) {
        Proveedor p = proveedorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Proveedor no encontrado"));
        p.setNombre(dto.getNombre());
        p.setContacto(dto.getContacto());
        p.setTelefono(dto.getTelefono());
        p.setEmail(dto.getEmail());
        if (dto.getActivo() != null) {
            p.setActivo(dto.getActivo());
        }
        return mapToDTO(proveedorRepository.save(p));
    }

    @Override
    public void eliminar(Long id) {
        if (!proveedorRepository.existsById(id)) {
            throw new ResourceNotFoundException("Proveedor no encontrado");
        }
        proveedorRepository.deleteById(id);
    }

    private ProveedorDTO mapToDTO(Proveedor p) {
        ProveedorDTO dto = new ProveedorDTO();
        dto.setId(p.getId());
        dto.setNombre(p.getNombre());
        dto.setContacto(p.getContacto());
        dto.setTelefono(p.getTelefono());
        dto.setEmail(p.getEmail());
        dto.setActivo(p.getActivo());
        return dto;
    }
}
