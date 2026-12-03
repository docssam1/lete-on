(() => {
  'use strict';
  const endpoint = 'https://fgahqumaldheqettmvqg.supabase.co/functions/v1/highselect-catalog';
  const key = 'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I';
  globalThis.LETE_STUDY_SOURCE = async (attempt, entry) => {
    const token = sessionStorage.getItem('highselectExamToken');
    if (!token) throw Object.assign(new Error('login required'), { code: 'login_required' });
    const query = new URLSearchParams({ action: 'study' });
    if (attempt) query.set('attempt', attempt);
    if (entry) {
      query.set('exam', entry.examId);
      query.set('number', entry.original.number);
    }
    const response = await fetch(endpoint + '?' + query, {
      headers: { apikey: key, Authorization: 'Bearer ' + token },
      cache: 'no-store',
    });
    if (!response.ok) throw Object.assign(new Error('study unavailable'), {
      code: response.status === 401 ? 'login_required' : 'study_unavailable',
    });
    const payload = await response.json();
    if (entry) return payload;
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
    const sessionKey = Array.from(new Uint8Array(bytes).slice(0, 12), value => value.toString(16).padStart(2, '0')).join('');
    return { ...payload, sessionKey };
  };
})();
