import { contact } from './site';

/** 產生含 base path 的站內連結，例如 url('features/') */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** 「聯絡我們」按鈕的目的地：一律先到站內聯絡頁（表單與電話都在那一頁），不直接把訪客帶離網站 */
export const contactHref = () => url('contact/');
export const contactExternal = () => false;
void contact;
