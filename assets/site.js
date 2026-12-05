const brief = document.querySelector('#brief');
if (brief) brief.addEventListener('submit', async event => {
 event.preventDefault(); const fields = new FormData(brief); const text = `Project: ${fields.get('business')}\nType: ${fields.get('type')}\nDetails: ${fields.get('details')}`; const status = document.querySelector('#form-status'); try { await navigator.clipboard.writeText(text); status.textContent = 'Brief copied. Share it with the studio directly.'; } catch { status.textContent = text; status.classList.add('status-copy'); }
});