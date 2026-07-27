package com.qmarket.controller;

import com.qmarket.model.ServerStatus;
import com.qmarket.service.QExchangeClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class StatusController {

    private final QExchangeClient qExchangeClient;

    public StatusController(QExchangeClient qExchangeClient) {
        this.qExchangeClient = qExchangeClient;
    }

    @GetMapping("/status")
    public ResponseEntity<ServerStatus> getStatus() {
        return qExchangeClient.getStatus()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.ok(createOfflineStatus()));
    }

    private ServerStatus createOfflineStatus() {
        ServerStatus status = new ServerStatus();
        status.setServerOnline(false);
        status.setPlayersOnline(0);
        status.setTps(0);
        status.setMarketTickCountdown(0);
        status.setApiStatus(false);
        return status;
    }
}
