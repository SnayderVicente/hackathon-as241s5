package hct.vicente.snayder.service;

import hct.vicente.snayder.model.Vehiculo;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface VehiculoService {

    Flux<Vehiculo> listarTodos();

    Mono<Vehiculo> buscarPorId(String id);

    Mono<Vehiculo> crear(Vehiculo vehiculo);

    Mono<Vehiculo> actualizar(String id, Vehiculo vehiculo);

    Mono<Void> eliminar(String id);

    Mono<Vehiculo> reactivar(String id);
}