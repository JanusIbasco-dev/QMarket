package com.qmarket.controller;

import com.qmarket.model.Candle;
import com.qmarket.model.Commodity;
import com.qmarket.service.QExchangeClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CommodityController {

    private final QExchangeClient qExchangeClient;

    public CommodityController(QExchangeClient qExchangeClient) {
        this.qExchangeClient = qExchangeClient;
    }

    @GetMapping("/commodities")
    public ResponseEntity<List<Commodity>> getCommodities() {
        List<Commodity> commodities = qExchangeClient.getCommodities();
        return ResponseEntity.ok(commodities);
    }

    @GetMapping("/commodity/{id}")
    public ResponseEntity<Commodity> getCommodity(@PathVariable String id) {
        return qExchangeClient.getCommodity(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/history/{commodity}")
    public ResponseEntity<List<Candle>> getHistory(@PathVariable String commodity) {
        List<Candle> history = qExchangeClient.getHistory(commodity);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/top")
    public ResponseEntity<List<Commodity>> getTopMovers() {
        List<Commodity> top = qExchangeClient.getTopMovers();
        return ResponseEntity.ok(top);
    }
}
