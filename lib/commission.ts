export function calculateCommission(totalAmount: number, commissionPercent = 12) {
  const commission = Number(((totalAmount * commissionPercent) / 100).toFixed(2));
  const ownerAmount = Number((totalAmount - commission).toFixed(2));
  return { commission, ownerAmount };
}

export function recommendSlot(hours: string[]) {
  const preferred = ["18:00", "19:00", "20:00"];
  return preferred.find((slot) => hours.includes(slot)) || hours[0] || null;
}
