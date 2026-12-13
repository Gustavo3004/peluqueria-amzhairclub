package com.jnarvaez.backend.model.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jnarvaez.backend.model.entity.Venta;

public interface VentaRepository extends JpaRepository<Venta, Long> {

}
