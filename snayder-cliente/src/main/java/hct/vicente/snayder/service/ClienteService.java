package hct.vicente.snayder.service;

import hct.vicente.snayder.model.Cliente;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface ClienteService {

    Flux<Cliente> listarTodos();

    Mono<Cliente> buscarPorId(String id);

    Mono<Cliente> crear(Cliente cliente);

    Mono<Cliente> actualizar(String id, Cliente cliente);

    Mono<Void> eliminar(String id);

    Mono<Cliente> reactivar(String id);
}