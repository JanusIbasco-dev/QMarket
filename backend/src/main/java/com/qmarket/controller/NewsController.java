package com.qmarket.controller;

import com.qmarket.model.MarketEvent;
import com.qmarket.model.MarketNews;
import com.qmarket.service.QExchangeClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class NewsController {

    private final QExchangeClient qExchangeClient;

    public NewsController(QExchangeClient qExchangeClient) {
        this.qExchangeClient = qExchangeClient;
    }

    @GetMapping("/news")
    public ResponseEntity<List<MarketNews>> getNews() {
        List<MarketNews> news = qExchangeClient.getNews();
        return ResponseEntity.ok(news);
    }

    @GetMapping("/events")
    public ResponseEntity<List<MarketEvent>> getEvents() {
        List<MarketEvent> events = qExchangeClient.getEvents();
        return ResponseEntity.ok(events);
    }
}
