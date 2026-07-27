package com.qmarket.model;

import java.time.Instant;

public class MarketNews {
    private String id;
    private String title;
    private String commodity;
    private String description;
    private boolean bullish;
    private double strength;
    private long remainingDuration;
    private Instant timestamp;

    public MarketNews() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCommodity() { return commodity; }
    public void setCommodity(String commodity) { this.commodity = commodity; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public boolean isBullish() { return bullish; }
    public void setBullish(boolean bullish) { this.bullish = bullish; }

    public double getStrength() { return strength; }
    public void setStrength(double strength) { this.strength = strength; }

    public long getRemainingDuration() { return remainingDuration; }
    public void setRemainingDuration(long remainingDuration) { this.remainingDuration = remainingDuration; }

    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
}
