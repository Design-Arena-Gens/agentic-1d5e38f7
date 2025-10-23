export function generateAffiliateId() {
  return `NW-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
}
