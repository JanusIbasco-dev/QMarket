package com.qmarket.service;

import com.qmarket.model.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import reactor.core.publisher.Mono;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class QExchangeClient {

    private static final Logger log = LoggerFactory.getLogger(QExchangeClient.class);

    private final WebClient webClient;
    private final int timeout;

    public QExchangeClient(
            @Value("${qexchange.base-url}") String baseUrl,
            @Value("${qexchange.timeout}") int timeout) {
        this.timeout = timeout;
        this.webClient = WebClient.builder()
                .baseUrl(baseUrl)
                .build();
    }

    public Optional<ServerStatus> getStatus() {
        try {
            ServerStatus status = webClient.get()
                    .uri("/api/status")
                    .retrieve()
                    .bodyToMono(ServerStatus.class)
                    .timeout(Duration.ofMillis(timeout))
                    .block();
            return Optional.ofNullable(status);
        } catch (Exception e) {
            log.warn("Failed to fetch server status: {}", e.getMessage());
            return Optional.empty();
        }
    }

    public List<Commodity> getCommodities() {
        try {
            List<Commodity> commodities = webClient.get()
                    .uri("/api/commodities")
                    .retrieve()
                    .bodyToFlux(Commodity.class)
                    .timeout(Duration.ofMillis(timeout))
                    .collectList()
                    .block();
            return commodities != null ? commodities : new ArrayList<>();
        } catch (Exception e) {
            log.warn("Failed to fetch commodities: {}", e.getMessage());
            return new ArrayList<>();
        }
    }

    public Optional<Commodity> getCommodity(String id) {
        try {
            Commodity commodity = webClient.get()
                    .uri("/api/commodity/{id}", id)
                    .retrieve()
                    .bodyToMono(Commodity.class)
                    .timeout(Duration.ofMillis(timeout))
                    .block();
            return Optional.ofNullable(commodity);
        } catch (WebClientResponseException.NotFound e) {
            log.warn("Commodity not found: {}", id);
            return Optional.empty();
        } catch (Exception e) {
            log.warn("Failed to fetch commodity {}: {}", id, e.getMessage());
            return Optional.empty();
        }
    }

    public List<Candle> getHistory(String commodity) {
        try {
            List<Candle> history = webClient.get()
                    .uri("/api/history/{commodity}", commodity)
                    .retrieve()
                    .bodyToFlux(Candle.class)
                    .timeout(Duration.ofMillis(timeout))
                    .collectList()
                    .block();
            return history != null ? history : new ArrayList<>();
        } catch (Exception e) {
            log.warn("Failed to fetch history for {}: {}", commodity, e.getMessage());
            return new ArrayList<>();
        }
    }

    public List<MarketNews> getNews() {
        try {
            List<MarketNews> news = webClient.get()
                    .uri("/api/news")
                    .retrieve()
                    .bodyToFlux(MarketNews.class)
                    .timeout(Duration.ofMillis(timeout))
                    .collectList()
                    .block();
            return news != null ? news : new ArrayList<>();
        } catch (Exception e) {
            log.warn("Failed to fetch news: {}", e.getMessage());
            return new ArrayList<>();
        }
    }

    public List<MarketEvent> getEvents() {
        try {
            List<MarketEvent> events = webClient.get()
                    .uri("/api/events")
                    .retrieve()
                    .bodyToFlux(MarketEvent.class)
                    .timeout(Duration.ofMillis(timeout))
                    .collectList()
                    .block();
            return events != null ? events : new ArrayList<>();
        } catch (Exception e) {
            log.warn("Failed to fetch events: {}", e.getMessage());
            return new ArrayList<>();
        }
    }

    public List<Commodity> getTopMovers() {
        try {
            List<Commodity> top = webClient.get()
                    .uri("/api/top")
                    .retrieve()
                    .bodyToFlux(Commodity.class)
                    .timeout(Duration.ofMillis(timeout))
                    .collectList()
                    .block();
            return top != null ? top : new ArrayList<>();
        } catch (Exception e) {
            log.warn("Failed to fetch top movers: {}", e.getMessage());
            return new ArrayList<>();
        }
    }

    public Mono<ServerStatus> getStatusReactive() {
        return webClient.get()
                .uri("/api/status")
                .retrieve()
                .bodyToMono(ServerStatus.class)
                .timeout(Duration.ofMillis(timeout))
                .onErrorResume(e -> {
                    log.warn("Reactive fetch status failed: {}", e.getMessage());
                    return Mono.empty();
                });
    }
}
