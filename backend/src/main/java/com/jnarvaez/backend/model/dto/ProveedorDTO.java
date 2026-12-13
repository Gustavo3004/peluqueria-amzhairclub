package com.jnarvaez.backend.model.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ProveedorDTO {
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;

    @NotBlank(message = "El contacto es obligatorio")
    private String contacto;

    @NotBlank(message = "El teléfono es obligatorio")
    private String telefono;

    private String email;
    private Boolean activo;
}
