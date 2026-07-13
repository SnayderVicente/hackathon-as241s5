package hct.vicente.snayder.repository;

import hct.vicente.snayder.model.Cliente;
import org.springframework.data.mongodb.repository.ReactiveMongoRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Mono;

@Repository
public interface ClienteRepository extends ReactiveMongoRepository<Cliente, String> {

    Mono<Cliente> findByDni(String dni);
}