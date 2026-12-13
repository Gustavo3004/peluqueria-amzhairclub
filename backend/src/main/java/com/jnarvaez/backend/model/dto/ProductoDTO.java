package com.jnarvaez.backend.model.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data 
public class ProductoDTO {
    private Long id;
    @NotBlank(message = "El nombre del producto es obligatorio")
    private String nombre;
    
    @NotNull(message = "El stock es obligatorio")
    @Min(value = 0, message = "El stock debe ser positivo")
    private Integer stock;

    @NotNull(message = "El stock es obligatorio")
    @Min(value = 0, message = "El stock debe ser positivo")
    private BigDecimal precio_unitario;

    @NotNull(message = "La categoría Id es obligatorio")
    private Long categoriaId;
    private String nombreCategoria;
}
