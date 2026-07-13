package hct.vicente.snayder.service.impl;

import hct.vicente.snayder.model.Cliente;
import hct.vicente.snayder.repository.ClienteRepository;
import hct.vicente.snayder.service.ClienteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class ClienteServiceImpl implements ClienteService {

    private final ClienteRepository clienteRepository;

    @Override
    public Flux<Cliente> listarTodos() {
        return clienteRepository.findAll();
    }

    @Override
    public Mono<Cliente> buscarPorId(String id) {
        return clienteRepository.findById(id);
    }

    @Override
    public Mono<Cliente> crear(Cliente cliente) {
        cliente.setEstado("ACTIVO");
        return clienteRepository.save(cliente);
    }

    @Override
    public Mono<Cliente> actualizar(String id, Cliente cliente) {
        return clienteRepository.findById(id)
                .flatMap(existente -> {
                    existente.setDni(cliente.getDni());
                    existente.setNombres(cliente.getNombres());
                    existente.setApellidos(cliente.getApellidos());
                    existente.setCelular(cliente.getCelular());
                    existente.setCorreo(cliente.getCorreo());
                    existente.setLicencia(cliente.getLicencia());
                    existente.setEstado(cliente.getEstado());
                    return clienteRepository.save(existente);
                });
    }

    @Override
    public Mono<Void> eliminar(String id) {
        return clienteRepository.findById(id)
                .flatMap(cliente -> {
                    cliente.setEstado("INACTIVO");
                    return clienteRepository.save(cliente);
                })
                .then();
    }

    @Override
    public Mono<Cliente> reactivar(String id) {
        return clienteRepository.findById(id)
                .flatMap(cliente -> {
                    cliente.setEstado("ACTIVO");
                    return clienteRepository.save(cliente);
                });
    }
}