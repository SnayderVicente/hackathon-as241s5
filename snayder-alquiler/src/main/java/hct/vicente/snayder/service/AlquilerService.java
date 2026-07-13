package hct.vicente.snayder.service;

import hct.vicente.snayder.model.Alquiler;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface AlquilerService {

    Flux<Alquiler> listarTodos();

    Mono<Alquiler> buscarPorId(String id);

    Mono<Alquiler> crear(Alquiler alquiler);

    Mono<Alquiler> actualizar(String id, Alquiler alquiler);

    Mono<Void> eliminar(String id);
}