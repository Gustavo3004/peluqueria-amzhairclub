package com.jnarvaez.backend.model.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data 
public class DetalleVentaDTO {
    @NotNull(message = "El ID del producto es obligatorio")
    private Long id_producto;

    @NotNull(message = "La cantidad es obligatoria")
    @Min(value = 1, message = "La cantidad mínima es 1")
    private Integer cantidad;

    private String nombreProducto;
    private BigDecimal precioUnitario;
    private BigDecimal subtotal;
}
