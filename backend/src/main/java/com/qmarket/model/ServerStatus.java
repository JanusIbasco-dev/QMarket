package com.qmarket.model;

import java.time.Instant;

public class ServerStatus {
    private boolean serverOnline;
    private int playersOnline;
    private double tps;
    private long marketTickCountdown;
    private Instant lastMarketUpdate;
    private boolean apiStatus;

    public ServerStatus() {}

    public boolean isServerOnline() { return serverOnline; }
    public void setServerOnline(boolean serverOnline) { this.serverOnline = serverOnline; }

    public int getPlayersOnline() { return playersOnline; }
    public void setPlayersOnline(int playersOnline) { this.playersOnline = playersOnline; }

    public double getTps() { return tps; }
    public void setTps(double tps) { this.tps = tps; }

    public long getMarketTickCountdown() { return marketTickCountdown; }
    public void setMarketTickCountdown(long marketTickCountdown) { this.marketTickCountdown = marketTickCountdown; }

    public Instant getLastMarketUpdate() { return lastMarketUpdate; }
    public void setLastMarketUpdate(Instant lastMarketUpdate) { this.lastMarketUpdate = lastMarketUpdate; }

    public boolean isApiStatus() { return apiStatus; }
    public void setApiStatus(boolean apiStatus) { this.apiStatus = apiStatus; }
}
