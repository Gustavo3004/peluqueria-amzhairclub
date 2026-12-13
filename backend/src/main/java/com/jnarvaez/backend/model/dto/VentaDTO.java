package com.jnarvaez.backend.model.dto;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

@Data
public class VentaDTO {
    @NotBlank(message = "El método de pago es obligatorio")
    private String metodoPago;

    @NotEmpty (message = "La venta debe incluir al menos un producto")
    private List<DetalleVentaDTO> detalles;
}
