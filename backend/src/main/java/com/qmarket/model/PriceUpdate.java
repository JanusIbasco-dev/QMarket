package com.qmarket.model;

import java.math.BigDecimal;

public class PriceUpdate {
    private String type;
    private String commodity;
    private BigDecimal price;
    private BigDecimal change;
    private BigDecimal changePercent;
    private BigDecimal buyVolume;
    private BigDecimal sellVolume;
    private long timestamp;

    public PriceUpdate() {}

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getCommodity() { return commodity; }
    public void setCommodity(String commodity) { this.commodity = commodity; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public BigDecimal getChange() { return change; }
    public void setChange(BigDecimal change) { this.change = change; }

    public BigDecimal getChangePercent() { return changePercent; }
    public void setChangePercent(BigDecimal changePercent) { this.changePercent = changePercent; }

    public BigDecimal getBuyVolume() { return buyVolume; }
    public void setBuyVolume(BigDecimal buyVolume) { this.buyVolume = buyVolume; }

    public BigDecimal getSellVolume() { return sellVolume; }
    public void setSellVolume(BigDecimal sellVolume) { this.sellVolume = sellVolume; }

    public long getTimestamp() { return timestamp; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
}
