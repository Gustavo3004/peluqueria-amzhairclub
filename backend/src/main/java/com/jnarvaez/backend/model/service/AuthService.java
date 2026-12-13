package com.jnarvaez.backend.model.service;

import com.jnarvaez.backend.model.dto.AuthRequestDTO;
import com.jnarvaez.backend.model.dto.AuthResponseDTO;

public interface AuthService {
    AuthResponseDTO login(AuthRequestDTO request);
}
