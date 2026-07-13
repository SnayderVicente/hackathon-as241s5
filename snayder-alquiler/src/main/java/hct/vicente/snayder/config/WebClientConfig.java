package hct.vicente.snayder.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

    @Value("${microservicio.cliente.url}")
    private String clienteUrl;

    @Value("${microservicio.vehiculo.url}")
    private String vehiculoUrl;

    @Bean(name = "clienteWebClient")
    public WebClient clienteWebClient() {
        return WebClient.builder().baseUrl(clienteUrl).build();
    }

    @Bean(name = "vehiculoWebClient")
    public WebClient vehiculoWebClient() {
        return WebClient.builder().baseUrl(vehiculoUrl).build();
    }
}