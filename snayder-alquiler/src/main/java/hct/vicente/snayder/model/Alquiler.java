package hct.vicente.snayder.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.time.LocalDate;

@Document(collection = "alquileres")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Alquiler {

    @Id
    private String id;

    @NotBlank(message = "El id del cliente es obligatorio")
    private String clienteId;

    @NotBlank(message = "El id del vehiculo es obligatorio")
    private String vehiculoId;

    @NotNull(message = "Los dias son obligatorios")
    @Positive(message = "Los dias deben ser mayor a 0")
    private Integer dias;

    @NotNull(message = "La fecha de inicio es obligatoria")
    private LocalDate fechaInicio;

    private LocalDate fechaFin;

    private Double total;

    private String estado;
}