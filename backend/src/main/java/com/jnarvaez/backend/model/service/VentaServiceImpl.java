package com.jnarvaez.backend.model.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.jnarvaez.backend.exception.ResourceNotFoundException;
import com.jnarvaez.backend.model.dto.DetalleVentaDTO;
import com.jnarvaez.backend.model.dto.VentaDTO;
import com.jnarvaez.backend.model.dto.VentaResponseDTO;
import com.jnarvaez.backend.model.entity.DetalleVenta;
import com.jnarvaez.backend.model.entity.Producto;
import com.jnarvaez.backend.model.entity.Usuario;
import com.jnarvaez.backend.model.entity.Venta;
import com.jnarvaez.backend.model.repository.ProductoRepository;
import com.jnarvaez.backend.model.repository.UsuarioRepository;
import com.jnarvaez.backend.model.repository.VentaRepository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor 
public class VentaServiceImpl implements VentaService {

    private final VentaRepository ventaRepository;
    private final ProductoRepository productoRepository;
    private final UsuarioRepository usuarioRepository;

    @Override
    @Transactional
    public VentaResponseDTO registrarVenta(VentaDTO dto, String correoUsuario) {
        Usuario usuario = usuarioRepository.findByCorreo(correoUsuario)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        Venta venta = Venta.builder()
                .fecha_venta(LocalDateTime.now())
                .usuario(usuario)
                .metodo_pago(dto.getMetodoPago())
                .total(BigDecimal.ZERO)
                .detalles(new ArrayList<>())
                .build();

        BigDecimal acumuladoTotal = BigDecimal.ZERO;

        for (DetalleVentaDTO detDto : dto.getDetalles()) {
            Producto producto = productoRepository.findById(detDto.getId_producto())
                .orElseThrow(() -> new ResourceNotFoundException("Producto ID " + detDto.getId_producto() + " no encontrado"));

            if (producto.getStock() < detDto.getCantidad()) {
                throw new IllegalArgumentException("Stock insuficiente para el producto: " + producto.getNombre());
            }

            // Descontar Stock
            producto.setStock(producto.getStock() - detDto.getCantidad());
            productoRepository.save(producto);

            BigDecimal subtotal = producto.getPrecio_unitario().multiply(BigDecimal.valueOf(detDto.getCantidad()));
            acumuladoTotal = acumuladoTotal.add(subtotal);

            DetalleVenta detalle = DetalleVenta.builder()
                    .venta(venta)
                    .producto(producto)
                    .cantidad(detDto.getCantidad())
                    .precio_unitario(producto.getPrecio_unitario())
                    .subtotal(subtotal)
                    .build();

            venta.getDetalles().add(detalle);
        }

        venta.setTotal(acumuladoTotal);
        Venta ventaGuardada = ventaRepository.save(venta);

        return mapToResponseDTO(ventaGuardada);
    }

    @Override
    public List<VentaResponseDTO> listarVentas() {
        return ventaRepository.findAll().stream().map(this::mapToResponseDTO).collect(Collectors.toList());
    }

    @Override
    public VentaResponseDTO obtenerPorId(Long id) {
        return ventaRepository.findById(id)
                .map(this::mapToResponseDTO)
                .orElseThrow(() -> new ResourceNotFoundException("Venta no encontrada"));
    }

    private VentaResponseDTO mapToResponseDTO(Venta v) {
        VentaResponseDTO dto = new VentaResponseDTO();
        dto.setId(v.getId());
        dto.setFecha(v.getFecha_venta());
        dto.setTotal(v.getTotal());
        dto.setMetodoPago(v.getMetodo_pago());
        dto.setNombreUsuario(v.getUsuario().getNombres());
        dto.setDetalles(v.getDetalles().stream().map(d -> {
            DetalleVentaDTO det = new DetalleVentaDTO();
            det.setId_producto(d.getProducto().getId());
            det.setNombreProducto(d.getProducto().getNombre());
            det.setCantidad(d.getCantidad());
            det.setPrecioUnitario(d.getPrecio_unitario());
            det.setSubtotal(d.getSubtotal());
            return det;
        }).collect(Collectors.toList()));
        return dto;
    }
}
