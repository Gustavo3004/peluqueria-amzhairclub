package com.jnarvaez.backend.model.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.jnarvaez.backend.exception.ResourceNotFoundException;
import com.jnarvaez.backend.model.dto.ProductoDTO;
import com.jnarvaez.backend.model.entity.Categoria;
import com.jnarvaez.backend.model.entity.Producto;
import com.jnarvaez.backend.model.repository.CategoriaRepository;
import com.jnarvaez.backend.model.repository.ProductoRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor 
public class ProductoServiceImpl implements ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;

    @Override
    public List<ProductoDTO> listarTodos() {
        return productoRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public ProductoDTO obtenerPorId(Long id) {
        return productoRepository.findById(id)
                .map(this::mapToDTO)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));
    }

    @Override
    public ProductoDTO crear(ProductoDTO dto) {
        Categoria c = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada"));

        Producto p = Producto.builder()
                .nombre(dto.getNombre())
                .precio_unitario(dto.getPrecio_unitario())
                .stock(dto.getStock())
                .categoria(c)
                .build();

        return mapToDTO(productoRepository.save(p));
    }

    @Override
    public ProductoDTO actualizar(Long id, ProductoDTO dto) {
        Producto p = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

        Categoria c = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada"));

        p.setNombre(dto.getNombre());
        p.setPrecio_unitario(dto.getPrecio_unitario());
        p.setStock(dto.getStock());
        p.setCategoria(c);

        return mapToDTO(productoRepository.save(p));
    }

    @Override
    public void eliminar(Long id) {
        if (!productoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Producto no encontrado");
        }
        productoRepository.deleteById(id);
    }

    private ProductoDTO mapToDTO(Producto p) {
        ProductoDTO dto = new ProductoDTO();
        dto.setId(p.getId());
        dto.setNombre(p.getNombre());
        dto.setPrecio_unitario(p.getPrecio_unitario());
        dto.setStock(p.getStock());
        dto.setCategoriaId(p.getCategoria().getId());
        dto.setNombreCategoria(p.getCategoria().getNombre());
        return dto;
    }
}
