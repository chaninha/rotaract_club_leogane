/* Module FORMULAIRE : validation + envoi réel vers formEndpoint (Formspree ou équivalent). Jamais de faux succès. */
const Form = {
  init(c) {
    const f = $('#f');
    if (!f) return;
    const p = new URLSearchParams(location.search);
    if (p.get('type') == 'rejoindre') {
      $('#type').value = 'Intérêt pour rejoindre le club';
      $('#sujet').value = 'Je souhaite rejoindre le Rotaract Club de Léogâne';
    }
    f.onsubmit = async (e) => {
      e.preventDefault();
      let ok = 1;
      const ck = (id, t, m) => {
          $('#e-' + id).textContent = t($('#' + id).value.trim()) ? '' : ((ok = 0), m);
        },
        st = $('#st');
      st.className = '';
      ck('nom', (v) => v.length > 1, 'Indiquez votre nom.');
      ck('mail', (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), 'Adresse courriel invalide.');
      ck('sujet', (v) => v.length > 2, 'Indiquez un sujet.');
      ck('msg', (v) => v.length > 9, 'Message trop court (10 caractères minimum).');
      if (!ok) return;
      if (!c.formEndpoint) {
        st.className = 'ko';
        st.textContent =
          "Envoi indisponible : le formulaire n'est pas encore connecté à un service. Écrivez-nous à " +
          c.contact.email +
          '.';
        return;
      }
      const b = $('#sb');
      b.disabled = true;
      b.textContent = 'Envoi en cours…';
      try {
        const r = await fetch(c.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            nom: $('#nom').value,
            email: $('#mail').value,
            telephone: $('#tel').value,
            type: $('#type').value,
            sujet: $('#sujet').value,
            message: $('#msg').value,
          }),
        });
        if (!r.ok) throw 0;
        st.className = 'ok';
        st.textContent = 'Merci, votre message a bien été transmis.';
        f.reset();
      } catch {
        st.className = 'ko';
        st.textContent = "L'envoi a échoué. Réessayez ou écrivez à " + c.contact.email + '.';
      }
      b.disabled = false;
      b.textContent = 'Envoyer';
    };
  },
};
