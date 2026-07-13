package hct.vicente.snayder.service.impl;

import hct.vicente.snayder.model.Vehiculo;
import hct.vicente.snayder.repository.VehiculoRepository;
import hct.vicente.snayder.service.VehiculoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class VehiculoServiceImpl implements VehiculoService {

    private final VehiculoRepository vehiculoRepository;

    @Override
    public Flux<Vehiculo> listarTodos() {
        return vehiculoRepository.findAll();
    }

    @Override
    public Mono<Vehiculo> buscarPorId(String id) {
        return vehiculoRepository.findById(id);
    }

    @Override
    public Mono<Vehiculo> crear(Vehiculo vehiculo) {
        vehiculo.setEstado("DISPONIBLE");
        return vehiculoRepository.save(vehiculo);
    }

    @Override
    public Mono<Vehiculo> actualizar(String id, Vehiculo vehiculo) {
        return vehiculoRepository.findById(id)
                .flatMap(existente -> {
                    existente.setPlaca(vehiculo.getPlaca());
                    existente.setMarca(vehiculo.getMarca());
                    existente.setModelo(vehiculo.getModelo());
                    existente.setAnio(vehiculo.getAnio());
                    existente.setColor(vehiculo.getColor());
                    existente.setPrecioPorDia(vehiculo.getPrecioPorDia());
                    existente.setEstado(vehiculo.getEstado());
                    return vehiculoRepository.save(existente);
                });
    }

    @Override
    public Mono<Void> eliminar(String id) {
        return vehiculoRepository.findById(id)
                .flatMap(vehiculo -> {
                    vehiculo.setEstado("INACTIVO");
                    return vehiculoRepository.save(vehiculo);
                })
                .then();
    }

    @Override
    public Mono<Vehiculo> reactivar(String id) {
        return vehiculoRepository.findById(id)
                .flatMap(vehiculo -> {
                    vehiculo.setEstado("DISPONIBLE");
                    return vehiculoRepository.save(vehiculo);
                });
    }
}