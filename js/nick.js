// The nickname form: one set of rules, messages and server calls for the profile page and the card at the chip.
import { load, setNick, validNick, cleanNick } from './points.js';
import { enabled, pushNick } from './online.js';

/** Fired on window after a name was saved in this tab (other tabs get the usual 'storage' event). */
export const NICK_EVENT = 'arcade:nick';

/** Wires a form with one text input and one message line. The form needs nothing else on the page. */
export function bindNickForm({ form, input, msg }) {
  let busy = false;
  const say = (text, err = false) => { msg.className = err ? 'form-msg err' : 'form-msg'; msg.textContent = text; };
  const refuse = (text) => { say(text, true); input.setAttribute('aria-invalid', 'true'); input.focus(); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const n = cleanNick(input.value);
    if (!validNick(n) || n !== input.value.trim()) {
      refuse(validNick(n) ? `Nicht erlaubte Zeichen. Vorschlag: „${n}“` : 'Der Name braucht 3 bis 16 Zeichen: Buchstaben, Ziffern, Leerzeichen, - oder _.');
      return;
    }
    input.removeAttribute('aria-invalid');
    let name = n, later = false, replaced = false;
    if (enabled()) {
      if (busy) return;
      busy = true;
      say('Wird gespeichert …');
      const r = await pushNick(n);
      busy = false;
      if (!r.ok && r.error === 'nick') {
        // The server refused the name as invalid: keep the old one.
        input.value = load().nick;
        refuse('Diesen Namen nimmt die Rangliste nicht. Probier einen anderen.');
        return;
      }
      if (r.ok && validNick(r.nick)) { replaced = r.nick !== n; name = r.nick; }
      else if (!r.ok && r.error !== 'unknown') later = true; // offline: saved here, sent with the next results
    }
    const s = setNick(name);
    if (!s) { say('Konnte nicht speichern.'); return; }
    if (replaced) say(`Dieser Name geht nicht. Du heißt jetzt ${s.nick}.`, true);
    else say(`Gespeichert: ${s.nick}${later ? ' (geht an die Rangliste, sobald sie erreichbar ist)' : ''}`);
    input.value = s.nick;
    dispatchEvent(new CustomEvent(NICK_EVENT, { detail: { nick: s.nick } }));
  });
}
