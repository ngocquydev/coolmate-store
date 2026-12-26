/** Formats a numeric amount in Vietnamese Dong (`vi-VN`, suffix `đ`). */
export function formatCurrency(value: number): string {
  return `${value.toLocaleString("vi-VN")}đ`;
}
