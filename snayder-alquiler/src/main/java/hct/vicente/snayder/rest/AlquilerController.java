package hct.vicente.snayder.rest;

import hct.vicente.snayder.model.Alquiler;
import hct.vicente.snayder.service.AlquilerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/alquileres")
@RequiredArgsConstructor
public class AlquilerController {

    private final AlquilerService alquilerService;

    @GetMapping
    public Flux<Alquiler> listarTodos() {
        return alquilerService.listarTodos();
    }

    @GetMapping("/{id}")
    public Mono<ResponseEntity<Alquiler>> buscarPorId(@PathVariable String id) {
        return alquilerService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .defaultIfEmpty(ResponseEntity.notFound().build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<Alquiler> crear(@Valid @RequestBody Alquiler alquiler) {
        return alquilerService.crear(alquiler);
    }

    @PutMapping("/{id}")
    public Mono<ResponseEntity<Alquiler>> actualizar(@PathVariable String id, @Valid @RequestBody Alquiler alquiler) {
        return alquilerService.actualizar(id, alquiler)
                .map(ResponseEntity::ok)
                .defaultIfEmpty(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public Mono<Void> eliminar(@PathVariable String id) {
        return alquilerService.eliminar(id);
    }
}