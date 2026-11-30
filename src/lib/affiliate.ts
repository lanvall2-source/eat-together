/**
 * 제휴 마케팅 (쿠팡 파트너스 건강기능식품 최저가 검색) 헬퍼
 */

export const AFFILIATE_CONFIG = {
  coupangTrackingId: 'AF5768110', // 쿠팡 파트너스 고유 ID
  subId: 'pillcheck',
  disclaimerText: '이 추천은 쿠팡 파트너스 활동의 일환으로, 구매 시 서비스 운영자에게 소정의 수수료가 제공될 수 있습니다.',
};

/**
 * 식약처 GMP 인증 정품 영양제 쿠팡 최저가 검색 게이트웨이 URL 생성
 */
export function getCoupangSupplementSearchUrl(supplementName: string): string {
  const query = `${supplementName} 식약처인증 건강기능식품`;
  const targetLanding = `https://www.coupang.com/np/search?component=&q=${encodeURIComponent(query)}&channel=user`;

  return `https://link.coupang.com/gateway.ec?landing=${encodeURIComponent(targetLanding)}&trackingCode=${AFFILIATE_CONFIG.coupangTrackingId}&subId=${AFFILIATE_CONFIG.subId}`;
}
