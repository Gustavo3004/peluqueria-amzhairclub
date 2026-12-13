package com.jnarvaez.backend.model.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jnarvaez.backend.model.entity.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

}
