/* Kayıt formu adresi ve kaynak takibi.
   Linkin sonundaki ?k=... değeri, kişinin nereden geldiğini gösterir (ör. ?k=linkedin).
   Yeni bir kaynak için linkin sonuna istenen ad yazılır, kodda değişiklik gerekmez.
   Değer yalnızca açık sekmede tutulur, çerez kullanılmaz. */
window.GM = (() => {
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScGhQCfUc1WAbIIB6OcTX1rlbbUSsY0duwEPa8nWsifywmp-Q/viewform'; // Google formunun yanıtlama adresi (https://docs.google.com/forms/d/e/.../viewform)
  const KAYNAK_ALANI = 'entry.2056051273'; // Formdaki "Kayıt kaynağı" sorusunun alan adı (entry.123456)
  const KEY = 'gm-kaynak';
  const oku = k => { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const yaz = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
  const sade = s => s.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, c => ({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'})[c])
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);

  const url = new URL(location.href);
  const gelen = sade(url.searchParams.get('k') || '');
  if (gelen) {
    yaz(KEY, gelen);
    // Adres çubuğundan kopyalanan link eski kaynağı taşımasın
    url.searchParams.delete('k');
    try { history.replaceState(null, '', url); } catch (e) {}
  }

  const tahmin = () => {
    let h = '';
    try { h = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    if (!h) return 'bilinmiyor';
    if (h === location.hostname) return 'web-sitesi';
    if (/instagram\.com$/.test(h)) return 'instagram-diger';
    if (/linkedin\.com$|^lnkd\.in$/.test(h)) return 'linkedin-diger';
    if (/whatsapp\.com$/.test(h)) return 'whatsapp-diger';
    if (/(^|\.)(google|bing|yandex|duckduckgo)\./.test(h)) return 'arama-motoru';
    return sade(h);
  };
  // Kayıt sayfasında çağrılır
  const kaynak = () => {
    let k = oku(KEY);
    if (!k) { k = tahmin(); yaz(KEY, k); }
    return k;
  };
  return { FORM, KAYNAK_ALANI, kaynak };
})();
