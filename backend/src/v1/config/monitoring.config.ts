export function isMonitoringEnabled(): boolean {
  return process.env.NODE_ENV === 'production';
}
