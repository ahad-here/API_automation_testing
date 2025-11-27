// Global Performance Thresholds
export const PERFORMANCE_THRESHOLDS = {
  responseTime: {
    p90: 300,    // 90th percentile < 300ms
    p95: 500,    // 95th percentile < 500ms
    p99: 1000,   // 99th percentile < 1000ms
  },
  errorRate: 0.1,      // Max 10% error rate
  requestsPerSecond: 1000, // Minimum RPS
  successRate: 0.99,   // 99% success rate
};