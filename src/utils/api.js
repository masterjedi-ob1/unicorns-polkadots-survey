const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || '';

const RETRY_KEY_SURVEY = 'upd_pending_surveys';
const RETRY_KEY_CONTACT = 'upd_pending_contacts';

async function postToAppsScript(data, type) {
  const payload = { ...data, type };

  if (!APPS_SCRIPT_URL) {
    console.warn('[UPD] No Apps Script URL configured. Data logged locally:', payload);
    return { ok: true, offline: true };
  }

  console.log('[UPD] Submitting to:', APPS_SCRIPT_URL);
  console.log('[UPD] Payload:', JSON.stringify(payload));

  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log('[UPD] Response status:', response.status);

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  return response.json();
}

function queueForRetry(key, data) {
  try {
    const pending = JSON.parse(localStorage.getItem(key) || '[]');
    pending.push(data);
    localStorage.setItem(key, JSON.stringify(pending));
  } catch {
    console.error('[UPD] Failed to queue data for retry');
  }
}

async function retryPending(key, type) {
  try {
    const pending = JSON.parse(localStorage.getItem(key) || '[]');
    if (pending.length === 0) return;

    const remaining = [];
    for (const item of pending) {
      try {
        await postToAppsScript(item, type);
      } catch {
        remaining.push(item);
      }
    }

    if (remaining.length > 0) {
      localStorage.setItem(key, JSON.stringify(remaining));
    } else {
      localStorage.removeItem(key);
    }
  } catch {
    // Silent fail on retry
  }
}

export async function submitSurvey(data) {
  // Attempt to flush any pending surveys first
  retryPending(RETRY_KEY_SURVEY, 'survey');

  try {
    return await postToAppsScript(data, 'survey');
  } catch (err) {
    queueForRetry(RETRY_KEY_SURVEY, data);
    // Don't block the user; survey is saved locally for retry
    console.warn('[UPD] Survey queued for retry:', err.message);
    return { ok: true, queued: true };
  }
}

export async function fetchSummary(workshop = null) {
  if (!APPS_SCRIPT_URL) {
    throw new Error('Apps Script URL not configured');
  }

  const url = new URL(APPS_SCRIPT_URL);
  url.searchParams.set('tab', 'summary');
  if (workshop) {
    url.searchParams.set('workshop', workshop);
  }

  const response = await fetch(url.toString(), {
    method: 'GET',
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch dashboard data: ${response.status}`);
  }
  return response.json();
}

export async function submitContact(data) {
  retryPending(RETRY_KEY_CONTACT, 'optin');

  try {
    return await postToAppsScript(data, 'optin');
  } catch (err) {
    queueForRetry(RETRY_KEY_CONTACT, data);
    console.warn('[UPD] Contact queued for retry:', err.message);
    return { ok: true, queued: true };
  }
}
