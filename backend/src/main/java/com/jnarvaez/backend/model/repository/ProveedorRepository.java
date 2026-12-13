package com.jnarvaez.backend.model.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jnarvaez.backend.model.entity.Proveedor;

public interface ProveedorRepository extends JpaRepository<Proveedor, Long> {
    boolean existsByNombre(String nombre);
    long countByActivoTrue();
}
