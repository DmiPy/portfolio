/**
 * BIRTHDAY SURPRISE: everything about it lives in this one file.
 *
 * 1. Ticket ("Vernissage"): only appears via the link …/portfolio/?gift
 *    (the QR code on the card). The normal link never shows it.
 * 2. Easter egg: click the lime name ticket in the header 5 times quickly.
 *    The conductor punches holes, then a hidden exhibit appears.
 *
 * Switching off (nothing to forget):
 * - After `until` the browser no longer shows anything, even if the site is not rebuilt.
 * - The first build after `until` (the GitHub workflow runs one automatically on 25 Dec)
 *   removes the ticket and the easter egg from the site completely.
 * - Turn it off immediately: enabled: false.
 */

export const GIFT = {
  enabled: true,
  /** last day it is shown (inclusive, YYYY-MM-DD) */
  until: '2026-12-24',

  /** printed on the ticket */
  date: '17.12.2026',
  to: 'Vlada',
  /** signature under the greeting; empty = no signature */
  from: '',

  /** language of the greeting text below (for screen readers / hyphenation) */
  lang: 'ru',
  /** DRAFT, please rewrite in your own words. One string = one paragraph. */
  message: [
    'С днём рождения, Влада!',
    'Это маленькая выставка твоих работ: гироид, 3D-печать, коррозия и весь путь от Харькова до Котбуса. Пусть она открывает двери, в которые тебе хочется войти.',
    'Здесь всё можно менять: этот сайт твой.',
  ],

  /** easter egg (hidden exhibit) */
  secretTitle: 'Exponat Nr. 00',
  secret: 'Ты нашла экспонат, которого нет в каталоге. Он только для тебя: самое ценное на этой выставке — ты сама.',
};

/** true while the surprise may be part of the build */
export function giftActive(now = new Date()): boolean {
  return GIFT.enabled && now.getTime() <= endOfDay(GIFT.until);
}

export function endOfDay(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
}
