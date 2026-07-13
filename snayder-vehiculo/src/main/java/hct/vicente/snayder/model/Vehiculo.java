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

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

@Document(collection = "vehiculos")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Vehiculo {

    @Id
    private String id;

    @NotBlank(message = "La placa es obligatoria")
    private String placa;

    @NotBlank(message = "La marca es obligatoria")
    private String marca;

    @NotBlank(message = "El modelo es obligatorio")
    private String modelo;

    @NotNull(message = "El anio es obligatorio")
    @Min(value = 1990, message = "El anio no puede ser menor a 1990")
    @Max(value = 2027, message = "El anio no puede ser mayor a 2027")
    private Integer anio;

    private String color;

    @NotNull(message = "El precio por dia es obligatorio")
    @Positive(message = "El precio por dia debe ser mayor a 0")
    private Double precioPorDia;

    private String estado;
}