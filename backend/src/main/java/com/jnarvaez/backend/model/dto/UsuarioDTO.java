package com.jnarvaez.backend.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data 
public class UsuarioDTO {
    private Long id;

    @NotBlank(message = "El DNI es obligatorio")
    private String dni;

    @NotBlank(message = "El Nombre es obligatorio")
    private String nombres;

    @NotBlank(message = "El Apellido es obligatorio")
    private String apellidos;
    private String telefono;

    @NotBlank(message = "El Correo es obligatorio")
    @Email(message = "Correo Inválido")
    private String correo;
    
    private String password;
    private Boolean activo;

    @NotNull(message = "EL ID del rol es obligatorio")
    private Long rolId;
    
    private String nombreRol;
}
