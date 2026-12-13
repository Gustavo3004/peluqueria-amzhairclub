package com.jnarvaez.backend.model.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jnarvaez.backend.model.entity.Categoria;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    boolean existsByNombre(String nombre);
}
