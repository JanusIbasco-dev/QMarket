package com.qmarket.model;

import java.math.BigDecimal;
import java.time.Instant;

public class Commodity {
    private String id;
    private String name;
    private BigDecimal price;
    private BigDecimal previousPrice;
    private BigDecimal high24h;
    private BigDecimal low24h;
    private BigDecimal buyVolume;
    private BigDecimal sellVolume;
    private BigDecimal totalVolume;
    private String trend;
    private boolean bullish;
    private String status;
    private String currentEvent;
    private BigDecimal priceChange;
    private BigDecimal priceChangePercent;
    private Instant lastUpdated;

    public Commodity() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public BigDecimal getPreviousPrice() { return previousPrice; }
    public void setPreviousPrice(BigDecimal previousPrice) { this.previousPrice = previousPrice; }

    public BigDecimal getHigh24h() { return high24h; }
    public void setHigh24h(BigDecimal high24h) { this.high24h = high24h; }

    public BigDecimal getLow24h() { return low24h; }
    public void setLow24h(BigDecimal low24h) { this.low24h = low24h; }

    public BigDecimal getBuyVolume() { return buyVolume; }
    public void setBuyVolume(BigDecimal buyVolume) { this.buyVolume = buyVolume; }

    public BigDecimal getSellVolume() { return sellVolume; }
    public void setSellVolume(BigDecimal sellVolume) { this.sellVolume = sellVolume; }

    public BigDecimal getTotalVolume() { return totalVolume; }
    public void setTotalVolume(BigDecimal totalVolume) { this.totalVolume = totalVolume; }

    public String getTrend() { return trend; }
    public void setTrend(String trend) { this.trend = trend; }

    public boolean isBullish() { return bullish; }
    public void setBullish(boolean bullish) { this.bullish = bullish; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCurrentEvent() { return currentEvent; }
    public void setCurrentEvent(String currentEvent) { this.currentEvent = currentEvent; }

    public BigDecimal getPriceChange() { return priceChange; }
    public void setPriceChange(BigDecimal priceChange) { this.priceChange = priceChange; }

    public BigDecimal getPriceChangePercent() { return priceChangePercent; }
    public void setPriceChangePercent(BigDecimal priceChangePercent) { this.priceChangePercent = priceChangePercent; }

    public Instant getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(Instant lastUpdated) { this.lastUpdated = lastUpdated; }
}
