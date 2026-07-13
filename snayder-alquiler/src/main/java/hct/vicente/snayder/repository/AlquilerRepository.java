package hct.vicente.snayder.repository;

import hct.vicente.snayder.model.Alquiler;
import org.springframework.data.mongodb.repository.ReactiveMongoRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;

@Repository
public interface AlquilerRepository extends ReactiveMongoRepository<Alquiler, String> {

    Flux<Alquiler> findByClienteId(String clienteId);

    Flux<Alquiler> findByVehiculoId(String vehiculoId);
}