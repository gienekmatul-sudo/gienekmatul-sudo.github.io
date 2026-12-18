// Simple performance monitoring utility using Performance Observer API
export const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    try {
      const observer = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach((entry) => {
          onPerfEntry(entry);
        });
      });

      // Observe major metrics
      observer.observe({ type: 'largest-contentful-paint', buffered: true });
      observer.observe({ type: 'first-input', buffered: true });
      observer.observe({ type: 'layout-shift', buffered: true });
    } catch (e) {
      // Browser might not support PerformanceObserver
      console.warn('PerformanceObserver not supported', e);
    }
  }
};

export const logPerformanceMetrics = () => {
  // Use import.meta.env for Vite compatibility instead of process.env
  if (import.meta.env.DEV) {
    reportWebVitals((metric) => {
      console.log(`[Performance] ${metric.name}:`, metric);
      if (metric.name === 'LCP' && metric.startTime > 2500) {
        console.warn('LCP is slow! Consider optimizing images or critical CSS.');
      }
    });
  }
};