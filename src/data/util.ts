import { contact } from './site';

/** 產生含 base path 的站內連結，例如 url('features/') */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** 「聯絡我們」按鈕的目的地：有設定表單網址就開表單，否則連到站內聯絡頁 */
export const contactHref = () => contact.formUrl || url('contact/');
export const contactExternal = () => !!contact.formUrl;
