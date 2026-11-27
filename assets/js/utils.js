/**
 * Utils - Outils réutilisables pour les invitations numériques
 * Compte à rebours, Ajout au calendrier (.ics & Google Calendar), RSVP interactif & WhatsApp, Confettis & Copie.
 */

const InvitationUtils = {
  /**
   * Initialise un compte à rebours dynamique
   * @param {string|Date} targetDate 
   * @param {Object} elements { daysId, hoursId, minutesId, secondsId }
   */
  initCountdown(targetDate, elements) {
    const target = new Date(targetDate).getTime();
    const daysEl = document.getElementById(elements.daysId);
    const hoursEl = document.getElementById(elements.hoursId);
    const minsEl = document.getElementById(elements.minutesId);
    const secsEl = document.getElementById(elements.secondsId);

    function update() {
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        if (daysEl) daysEl.textContent = '00';
        if (hoursEl) hoursEl.textContent = '00';
        if (minsEl) minsEl.textContent = '00';
        if (secsEl) secsEl.textContent = '00';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  },

  /**
   * Génère les liens de calendrier Google et fichier .ICS pour Apple/Outlook
   */
  calendar: {
    formatDateToICS(date) {
      return date.toISOString().replace(/-|:|\.\d+/g, '');
    },

    getGoogleCalendarUrl({ title, description, location, startDate, endDate }) {
      const start = this.formatDateToICS(new Date(startDate));
      const end = this.formatDateToICS(new Date(endDate));
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(location)}`;
    },

    downloadICS({ title, description, location, startDate, endDate, filename = 'invitation.ics' }) {
      const start = this.formatDateToICS(new Date(startDate));
      const end = this.formatDateToICS(new Date(endDate));
      const now = this.formatDateToICS(new Date());

      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Invitations Numeriques//FR',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        `UID:${Date.now()}@invitationsnumeriques.fr`,
        `DTSTAMP:${now}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
        `LOCATION:${location}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  },

  /**
   * Affichage d'un toast notification fluide
   */
  showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        pointer-events: none;
      `;
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    toast.style.cssText = `
      background: rgba(18, 18, 22, 0.92);
      backdrop-filter: blur(12px);
      color: #fff;
      padding: 12px 20px;
      border-radius: 9999px;
      font-size: 14px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      border: 1px solid rgba(255,255,255,0.15);
      display: flex;
      align-items: center;
      gap: 10px;
      pointer-events: auto;
      transform: translateY(20px);
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;

    const icon = type === 'success' ? '✨' : 'ℹ️';
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });

    setTimeout(() => {
      toast.style.transform = 'translateY(10px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  /**
   * Copier du texte dans le presse-papier avec confirmation visuelle
   */
  async copyText(text, successMsg = 'Copié dans le presse-papier !') {
    try {
      await navigator.clipboard.writeText(text);
      this.showToast(successMsg, 'success');
      return true;
    } catch (err) {
      // Fallback
      const input = document.createElement('input');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      this.showToast(successMsg, 'success');
      return true;
    }
  },

  /**
   * Déclenche une pluie de confettis
   */
  launchConfetti() {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 250);
    } else {
      // Fallback visuel simple
      this.showToast('🎉 Félicitations ! Votre réponse a été enregistrée.');
    }
  },

  /**
   * Envoi de réponse RSVP vers WhatsApp pré-rempli
   */
  sendRSVPViaWhatsApp({ phoneNumber, eventName, guestName, attending, adults, children, diet, message }) {
    const status = attending === 'yes' ? '✅ Présent(e) avec grand plaisir !' : '❌ Ne pourra malheureusement pas assister';
    let text = `*RÉPONSE INVITATION - ${eventName.toUpperCase()}*\n\n`;
    text += `👤 *Nom / Prénom :* ${guestName}\n`;
    text += `💌 *Réponse :* ${status}\n`;
    if (attending === 'yes') {
      if (adults) text += `👥 *Nombre d'adultes :* ${adults}\n`;
      if (children) text += `👶 *Nombre d'enfants :* ${children}\n`;
      if (diet) text += `🍽️ *Régime / Allergies :* ${diet}\n`;
    }
    if (message) text += `💬 *Mot doux :* "${message}"\n`;

    const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }
};

window.InvitationUtils = InvitationUtils;
