package hct.vicente.snayder.model;

import lombok.Data;

@Data
public class VehiculoDTO {
    private String id;
    private String placa;
    private Double precioPorDia;
    private String estado;
}