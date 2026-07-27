package com.qmarket.service;

import com.qmarket.websocket.MarketWebSocketHandler;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.socket.*;
import org.springframework.web.socket.client.WebSocketConnectionManager;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;

import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicBoolean;

@Service
public class WebSocketManager implements WebSocketHandler {

    private static final Logger log = LoggerFactory.getLogger(WebSocketManager.class);

    private final String qexchangeWsUrl;
    private final MarketWebSocketHandler marketWebSocketHandler;
    private WebSocketSession session;
    private final AtomicBoolean connected = new AtomicBoolean(false);
    private final AtomicBoolean connectionAttempted = new AtomicBoolean(false);

    public WebSocketManager(
            @Value("${qexchange.ws-url}") String qexchangeWsUrl,
            MarketWebSocketHandler marketWebSocketHandler) {
        this.qexchangeWsUrl = qexchangeWsUrl;
        this.marketWebSocketHandler = marketWebSocketHandler;
    }

    @PostConstruct
    public void init() {
        connect();
    }

    public synchronized void connect() {
        if (connected.get()) return;
        connectionAttempted.set(true);

        try {
            StandardWebSocketClient client = new StandardWebSocketClient();
            WebSocketConnectionManager manager = new WebSocketConnectionManager(client, this, qexchangeWsUrl);
            manager.setAutoStartup(true);
            manager.start();
            log.info("Connecting to QExchange WebSocket at {}", qexchangeWsUrl);
        } catch (Exception e) {
            log.warn("Failed to connect to QExchange WebSocket: {}", e.getMessage());
        }
    }

    @Scheduled(fixedDelay = 5000)
    public void reconnectIfNeeded() {
        if (!connectionAttempted.get()) return;
        if (!connected.get()) {
            log.info("Attempting to reconnect to QExchange WebSocket...");
            connect();
        }
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        this.session = session;
        connected.set(true);
        log.info("Connected to QExchange WebSocket");
    }

    @Override
    public void handleMessage(WebSocketSession session, WebSocketMessage<?> message) {
        String payload;
        if (message instanceof TextMessage textMessage) {
            payload = textMessage.getPayload();
        } else if (message instanceof BinaryMessage binaryMessage) {
            ByteBuffer buf = binaryMessage.getPayload();
            payload = StandardCharsets.UTF_8.decode(buf).toString();
        } else {
            return;
        }
        marketWebSocketHandler.broadcast(payload);
    }

    @Override
    public void handleTransportError(WebSocketSession session, Throwable exception) {
        log.error("WebSocket transport error: {}", exception.getMessage());
        connected.set(false);
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus closeStatus) {
        this.session = null;
        connected.set(false);
        log.info("Disconnected from QExchange WebSocket: {}", closeStatus);
    }

    @Override
    public boolean supportsPartialMessages() {
        return false;
    }
}
