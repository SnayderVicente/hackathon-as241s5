package hct.vicente.snayder.service.impl;

import hct.vicente.snayder.model.Alquiler;
import hct.vicente.snayder.model.ClienteDTO;
import hct.vicente.snayder.model.VehiculoDTO;
import hct.vicente.snayder.repository.AlquilerRepository;
import hct.vicente.snayder.service.AlquilerService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import reactor.core.publisher.Flux;

@Service
@RequiredArgsConstructor
public class AlquilerServiceImpl implements AlquilerService {

    private final AlquilerRepository alquilerRepository;

    @Qualifier("clienteWebClient")
    private final WebClient clienteWebClient;

    @Qualifier("vehiculoWebClient")
    private final WebClient vehiculoWebClient;

    @Override
    public Flux<Alquiler> listarTodos() {
        return alquilerRepository.findAll();
    }

    @Override
    public Mono<Alquiler> buscarPorId(String id) {
        return alquilerRepository.findById(id);
    }

    @Override
    public Mono<Alquiler> crear(Alquiler alquiler) {
        Mono<ClienteDTO> clienteMono = clienteWebClient.get()
                .uri("/api/clientes/{id}", alquiler.getClienteId())
                .retrieve()
                .bodyToMono(ClienteDTO.class);

        Mono<VehiculoDTO> vehiculoMono = vehiculoWebClient.get()
                .uri("/api/vehiculos/{id}", alquiler.getVehiculoId())
                .retrieve()
                .bodyToMono(VehiculoDTO.class);

        return Mono.zip(clienteMono, vehiculoMono)
                .flatMap(tuple -> {
                    ClienteDTO cliente = tuple.getT1();
                    VehiculoDTO vehiculo = tuple.getT2();

                    if (!"ACTIVO".equalsIgnoreCase(cliente.getEstado())) {
                        return Mono.error(new IllegalStateException("El cliente no esta activo"));
                    }
                    if (!"DISPONIBLE".equalsIgnoreCase(vehiculo.getEstado())) {
                        return Mono.error(new IllegalStateException("El vehiculo no esta disponible"));
                    }

                    alquiler.setFechaFin(alquiler.getFechaInicio().plusDays(alquiler.getDias()));
                    alquiler.setTotal(vehiculo.getPrecioPorDia() * alquiler.getDias());
                    alquiler.setEstado("ACTIVO");

                    return alquilerRepository.save(alquiler);
                });
    }

    @Override
    public Mono<Alquiler> actualizar(String id, Alquiler alquiler) {
        return alquilerRepository.findById(id)
                .flatMap(existente ->
                    vehiculoWebClient.get()
                        .uri("/api/vehiculos/{id}", existente.getVehiculoId())
                        .retrieve()
                        .bodyToMono(VehiculoDTO.class)
                        .flatMap(vehiculo -> {
                            existente.setDias(alquiler.getDias());
                            existente.setFechaInicio(alquiler.getFechaInicio());
                            existente.setFechaFin(alquiler.getFechaInicio().plusDays(alquiler.getDias()));
                            existente.setTotal(vehiculo.getPrecioPorDia() * alquiler.getDias());
                            return alquilerRepository.save(existente);
                        })
                );
    }

    @Override
    public Mono<Void> eliminar(String id) {
        return alquilerRepository.findById(id)
                .flatMap(alquiler -> {
                    alquiler.setEstado("INACTIVO");
                    return alquilerRepository.save(alquiler);
                })
                .then();
    }
}