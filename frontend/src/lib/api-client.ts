import { Commodity, Candle, MarketNews, MarketEvent, ServerStatus } from './types';

// QExchange plugin's embedded REST API (port 8081 by default)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081';

class ApiClient {
  private baseUrl: string;
  private abortController: AbortController | null = null;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    this.cancelPending();
    this.abortController = new AbortController();

    const timeoutMs = 10000;
    const timeoutId = setTimeout(() => this.abortController?.abort(), timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        signal: this.abortController.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new ApiError(
          `HTTP ${response.status}: ${response.statusText}`,
          response.status
        );
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof ApiError) throw error;
      if ((error as Error).name === 'AbortError') {
        throw new ApiError('Request timed out', 408);
      }
      throw new ApiError(
        `Network error: ${(error as Error).message}`,
        0
      );
    }
  }

  private cancelPending(): void {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
  }

  // -- Status --
  async getStatus(): Promise<ServerStatus> {
    return this.request<ServerStatus>('/api/status');
  }

  // -- Commodities --
  async getCommodities(): Promise<Commodity[]> {
    return this.request<Commodity[]>('/api/commodities');
  }

  async getCommodity(id: string): Promise<Commodity> {
    return this.request<Commodity>(`/api/commodity/${id}`);
  }

  async getHistory(commodity: string): Promise<Candle[]> {
    return this.request<Candle[]>(`/api/history/${commodity}`);
  }

  // -- News & Events --
  async getNews(): Promise<MarketNews[]> {
    return this.request<MarketNews[]>('/api/news');
  }

  async getEvents(): Promise<MarketEvent[]> {
    return this.request<MarketEvent[]>('/api/events');
  }

  // -- Top Movers --
  async getTopMovers(): Promise<Commodity[]> {
    return this.request<Commodity[]>('/api/top');
  }

  // -- Health --
  async getHealth(): Promise<{ status: string; service: string; version: string }> {
    return this.request('/health');
  }
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const apiClient = new ApiClient();
export default apiClient;
