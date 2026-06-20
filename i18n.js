/* ============================================================
   i18n.js — Internacionalización para Cita Bonita
   ============================================================ */

let currentLang = 'es';

const translations = {
  es: {
    footer_text: 'Creado con amor ❤️ por David Carreres Gómez &copy; ',
    welcome_title: 'Tengo una pregunta importante…',
    welcome_subtitle: '¿Aceptarías una cita bonita conmigo?',
    btn_yes: 'Sí, acepto ✨',
    btn_no: 'No',
    btn_no_sure: '¿Seguro/a? 🤔',
    btn_no_escaped: 'No era una opción 😄',
    thanks_title: 'Sabía que tenías buen gusto.',
    thanks_subtitle: 'Gracias por aceptar esta peligrosa aventura de café, sushi o lo que surja.',
    btn_lets_go: 'Vamos allá',
    dt_title: 'Elige el día y la hora',
    dt_trigger_placeholder: '📅 Elige un día del mes…',
    dt_label_time: 'Hora',
    btn_continue: 'Continuar',
    btn_back: '← Volver',
    plan_title: 'Ahora solo queda elegir el plan.',
    plan_cafe_name: 'Café',
    plan_cafe_desc: 'Un café tranquilo y buena charla',
    plan_sushi_name: 'Sushi',
    plan_sushi_desc: 'Rolls, edamame y risas',
    plan_icecream_name: 'Helado',
    plan_icecream_desc: 'Paseo con helado, clásico infalible',
    plan_walk_name: 'Paseo bonito',
    plan_walk_desc: 'Caminar sin prisa por un sitio bonito',
    plan_dinner_name: 'Cena tranquila',
    plan_dinner_desc: 'Algo más especial, con calma',
    plan_surprise_name: 'Sorpresa',
    plan_surprise_desc: 'Déjame preparar algo',
    notes_title: '¿Quieres añadir algo más?',
    notes_subtitle: 'Si tienes algún detalle o mensaje especial, escríbelo aquí. Es totalmente opcional.',
    notes_placeholder: 'Escribe aquí si quieres…',
    btn_skip: 'Saltar este paso',
    confirm_title: 'Todo listo',
    confirm_subtitle: 'Revisa los detalles de nuestra cita:',
    lbl_note: '💬 Nota',
    lbl_date: '📅 Fecha',
    lbl_time: '🕐 Hora',
    lbl_plan: '🎯 Plan',
    btn_send: 'Confirmar y enviar 💌',
    success_title: '¡Perfecto!',
    success_msg: 'Tu respuesta se ha registrado correctamente.<br>Yo ya estoy sonriendo. 💌',
    sending: 'Enviando…',
    error_msg: 'Algo salió mal, pero no pasa nada. Inténtalo de nuevo.',
    btn_retry: 'Reintentar 💌',
    btn_no_giveup: '¡Vale, me rindo! Pulsa el rosa 🌸',
    tab_miss_you: '¡Vuelve, te echo de menos! 💖',
    tab_unread: 'Tienes una carta sin abrir 💌',
    btn_google_cal: 'Añadir a Google Calendar',
    btn_apple_cal: 'Añadir a Apple/Outlook',
    success_Cafe: '¡Perfecto! El olor a café y una buena charla nos esperan. ☕',
    success_Sushi: '¡Perfecto! Ya estoy practicando con los palillos. 🍣',
    success_Icecream: '¡Perfecto! Un paseíto con helado es un plan infalible. 🍦',
    success_Walk: '¡Perfecto! Ya estoy buscando la ruta más bonita. 🌿',
    success_Dinner: '¡Perfecto! Reservando el sitio ideal para una cena inolvidable. 🍷',
    success_Surprise: '¡Perfecto! Prepárate para dejarte llevar, va a ser espectacular. ✨',
    cd_title: 'Nos vemos en:',
    cd_days: 'd',
    cd_hours: 'h',
    cd_mins: 'm',
    cd_secs: 's',
    cd_passed: '¡Es hoy! 💖'
  },
  en: {
    footer_text: 'Created with love ❤️ by David Carreres Gómez &copy; ',
    welcome_title: 'I have an important question…',
    welcome_subtitle: 'Would you accept a beautiful date with me?',
    btn_yes: 'Yes, I accept ✨',
    btn_no: 'No',
    btn_no_sure: 'Are you sure? 🤔',
    btn_no_escaped: 'That was not an option 😄',
    thanks_title: 'I knew you had good taste.',
    thanks_subtitle: 'Thanks for accepting this dangerous adventure of coffee, sushi, or whatever comes up.',
    btn_lets_go: "Let's go",
    dt_title: 'Choose the day and time',
    dt_trigger_placeholder: '📅 Choose a day of the month…',
    dt_label_time: 'Time',
    btn_continue: 'Continue',
    btn_back: '← Back',
    plan_title: 'Now we just need to pick the plan.',
    plan_cafe_name: 'Coffee',
    plan_cafe_desc: 'A quiet coffee and good conversation',
    plan_sushi_name: 'Sushi',
    plan_sushi_desc: 'Rolls, edamame, and laughs',
    plan_icecream_name: 'Ice Cream',
    plan_icecream_desc: 'A walk with ice cream, an infallible classic',
    plan_walk_name: 'Nice Walk',
    plan_walk_desc: 'Walking unhurriedly through a beautiful place',
    plan_dinner_name: 'Quiet Dinner',
    plan_dinner_desc: 'Something more special, taking it easy',
    plan_surprise_name: 'Surprise',
    plan_surprise_desc: 'Let me prepare something',
    notes_title: 'Do you want to add anything else?',
    notes_subtitle: 'If you have any special details or messages, write them here. It is completely optional.',
    notes_placeholder: 'Write here if you want…',
    btn_skip: 'Skip this step',
    confirm_title: 'All set',
    confirm_subtitle: 'Check the details of our date:',
    lbl_note: '💬 Note',
    lbl_date: '📅 Date',
    lbl_time: '🕐 Time',
    lbl_plan: '🎯 Plan',
    btn_send: 'Confirm and send 💌',
    success_title: 'Perfect!',
    success_msg: 'Your response has been successfully registered.<br>I am already smiling. 💌',
    sending: 'Sending…',
    error_msg: "Something went wrong, but it's okay. Try again.",
    btn_retry: 'Retry 💌',
    btn_no_giveup: 'Okay, I give up! Press the pink one 🌸',
    tab_miss_you: 'Come back, I miss you! 💖',
    tab_unread: 'You have an unread letter 💌',
    btn_google_cal: 'Add to Google Calendar',
    btn_apple_cal: 'Add to Apple/Outlook',
    success_Cafe: 'Perfect! The smell of coffee and a good chat await us. ☕',
    success_Sushi: 'Perfect! I am already practicing with chopsticks. 🍣',
    success_Icecream: 'Perfect! A walk with ice cream is an infallible plan. 🍦',
    success_Walk: 'Perfect! I am already looking for the most beautiful route. 🌿',
    success_Dinner: 'Perfect! Reserving the ideal place for an unforgettable dinner. 🍷',
    success_Surprise: 'Perfect! Get ready to be swept away, it will be spectacular. ✨',
    cd_title: 'See you in:',
    cd_days: 'd',
    cd_hours: 'h',
    cd_mins: 'm',
    cd_secs: 's',
    cd_passed: "It's today! 💖"
  },
  de: {
    footer_text: 'Mit Liebe gemacht ❤️ von David Carreres Gómez &copy; ',
    welcome_title: 'Ich habe eine wichtige Frage…',
    welcome_subtitle: 'Würdest du einem schönen Date mit mir zustimmen?',
    btn_yes: 'Ja, ich nehme an ✨',
    btn_no: 'Nein',
    btn_no_sure: 'Bist du sicher? 🤔',
    btn_no_escaped: 'Das war keine Option 😄',
    thanks_title: 'Ich wusste, du hast einen guten Geschmack.',
    thanks_subtitle: 'Danke, dass du dieses gefährliche Abenteuer von Kaffee, Sushi oder was auch immer auf dich nimmst.',
    btn_lets_go: "Los geht's",
    dt_title: 'Wähle Tag und Zeit',
    dt_trigger_placeholder: '📅 Wähle einen Tag im Monat…',
    dt_label_time: 'Zeit',
    btn_continue: 'Weiter',
    btn_back: '← Zurück',
    plan_title: 'Jetzt müssen wir nur noch den Plan wählen.',
    plan_cafe_name: 'Kaffee',
    plan_cafe_desc: 'Ein ruhiger Kaffee und ein gutes Gespräch',
    plan_sushi_name: 'Sushi',
    plan_sushi_desc: 'Rolls, Edamame und Lachen',
    plan_icecream_name: 'Eiscreme',
    plan_icecream_desc: 'Ein Spaziergang mit Eis, ein unfehlbarer Klassiker',
    plan_walk_name: 'Schöner Spaziergang',
    plan_walk_desc: 'Ein unbeschwerter Spaziergang an einem schönen Ort',
    plan_dinner_name: 'Ruhiges Abendessen',
    plan_dinner_desc: 'Etwas Besonderes, ganz in Ruhe',
    plan_surprise_name: 'Überraschung',
    plan_surprise_desc: 'Lass mich etwas vorbereiten',
    notes_title: 'Möchtest du noch etwas hinzufügen?',
    notes_subtitle: 'Wenn du besondere Details oder Nachrichten hast, schreibe sie hier. Es ist völlig freiwillig.',
    notes_placeholder: 'Schreibe hier, wenn du möchtest…',
    btn_skip: 'Diesen Schritt überspringen',
    confirm_title: 'Alles bereit',
    confirm_subtitle: 'Überprüfe die Details unseres Dates:',
    lbl_note: '💬 Notiz',
    lbl_date: '📅 Datum',
    lbl_time: '🕐 Zeit',
    lbl_plan: '🎯 Plan',
    btn_send: 'Bestätigen und senden 💌',
    success_title: 'Perfekt!',
    success_msg: 'Deine Antwort wurde erfolgreich registriert.<br>Ich lächle jetzt schon. 💌',
    sending: 'Senden…',
    error_msg: 'Etwas ist schiefgelaufen, aber das macht nichts. Versuch es noch einmal.',
    btn_retry: 'Erneut versuchen 💌',
    btn_no_giveup: 'Okay, ich gebe auf! Drück den pinken 🌸',
    tab_miss_you: 'Komm zurück, ich vermisse dich! 💖',
    tab_unread: 'Du hast einen ungelesenen Brief 💌',
    btn_google_cal: 'Zu Google Kalender hinzufügen',
    btn_apple_cal: 'Zu Apple/Outlook hinzufügen',
    success_Cafe: 'Perfekt! Der Duft von Kaffee und ein gutes Gespräch erwarten uns. ☕',
    success_Sushi: 'Perfekt! Ich übe schon mit Stäbchen. 🍣',
    success_Icecream: 'Perfekt! Ein Spaziergang mit Eis ist ein unfehlbarer Plan. 🍦',
    success_Walk: 'Perfekt! Ich suche schon nach der schönsten Route. 🌿',
    success_Dinner: 'Perfekt! Ich reserviere den idealen Ort für ein unvergessliches Abendessen. 🍷',
    success_Surprise: 'Perfekt! Mach dich bereit, dich treiben zu lassen, es wird spektakulär. ✨',
    cd_title: 'Wir sehen uns in:',
    cd_days: 't',
    cd_hours: 's',
    cd_mins: 'm',
    cd_secs: 's',
    cd_passed: 'Es ist heute! 💖'
  },
  sr: {
    footer_text: 'Napravljeno s ljubavlju ❤️ od Davida Kareresa Gomeza &copy; ',
    welcome_title: 'Imam jedno važno pitanje…',
    welcome_subtitle: 'Da li bi pristala na jedan lep sastanak sa mnom?',
    btn_yes: 'Da, pristajem ✨',
    btn_no: 'Ne',
    btn_no_sure: 'Da li si sigurna? 🤔',
    btn_no_escaped: 'To nije bila opcija 😄',
    thanks_title: 'Znao sam da imaš dobar ukus.',
    thanks_subtitle: 'Hvala što si prihvatila ovu opasnu avanturu sa kafom, sušijem ili šta god nam padne na pamet.',
    btn_lets_go: 'Idemo',
    dt_title: 'Izaberi dan i vreme',
    dt_trigger_placeholder: '📅 Izaberi dan u mesecu…',
    dt_label_time: 'Vreme',
    btn_continue: 'Nastavi',
    btn_back: '← Nazad',
    plan_title: 'Sada samo treba da izaberemo plan.',
    plan_cafe_name: 'Kafa',
    plan_cafe_desc: 'Mirna kafa i dobar razgovor',
    plan_sushi_name: 'Suši',
    plan_sushi_desc: 'Rolnice, edamame i smeh',
    plan_icecream_name: 'Sladoled',
    plan_icecream_desc: 'Šetnja uz sladoled, nepogrešiv klasik',
    plan_walk_name: 'Lepa šetnja',
    plan_walk_desc: 'Lagana šetnja na nekom lepom mestu',
    plan_dinner_name: 'Mirna večera',
    plan_dinner_desc: 'Nešto posebnije, opušteno',
    plan_surprise_name: 'Iznenađenje',
    plan_surprise_desc: 'Pusti mene da pripremim nešto',
    notes_title: 'Želiš li još nešto da dodaš?',
    notes_subtitle: 'Ako imaš neki poseban detalj ili poruku, napiši je ovde. Ovo je potpuno opciono.',
    notes_placeholder: 'Napiši ovde ako želiš…',
    btn_skip: 'Preskoči ovaj korak',
    confirm_title: 'Sve je spremno',
    confirm_subtitle: 'Pregledaj detalje našeg sastanka:',
    lbl_note: '💬 Beleška',
    lbl_date: '📅 Datum',
    lbl_time: '🕐 Vreme',
    lbl_plan: '🎯 Plan',
    btn_send: 'Potvrdi i pošalji 💌',
    success_title: 'Savršeno!',
    success_msg: 'Tvoj odgovor je uspešno zabeležen.<br>Ja se već smeškam. 💌',
    sending: 'Slanje…',
    error_msg: 'Nešto je pošlo po zlu, ali nema veze. Pokušaj ponovo.',
    btn_retry: 'Pokušaj ponovo 💌',
    btn_no_giveup: 'U redu, predajem se! Pritisni onaj roze 🌸',
    tab_miss_you: 'Vrati se, nedostaješ mi! 💖',
    tab_unread: 'Imaš neotvoreno pismo 💌',
    btn_google_cal: 'Dodaj u Google Kalendar',
    btn_apple_cal: 'Dodaj u Apple/Outlook',
    success_Cafe: 'Savršeno! Miris kafe i dobar razgovor nas čekaju. ☕',
    success_Sushi: 'Savršeno! Već vežbam sa štapićima. 🍣',
    success_Icecream: 'Savršeno! Šetnja sa sladoledom je nepogrešiv plan. 🍦',
    success_Walk: 'Savršeno! Već tražim najlepšu rutu. 🌿',
    success_Dinner: 'Savršeno! Rezervišem idealno mesto za nezaboravnu večeru. 🍷',
    success_Surprise: 'Savršeno! Spremi se da se prepustiš, biće spektakularno. ✨',
    cd_title: 'Vidimo se za:',
    cd_days: 'd',
    cd_hours: 's',
    cd_mins: 'm',
    cd_secs: 's',
    cd_passed: 'To je danas! 💖'
  }
};

function t(key) {
  return translations[currentLang]?.[key] || translations['es'][key] || key;
}

// Map ISO 3166-1 alpha-2 country codes to our supported languages
function mapCountryToLang(countryCode) {
  const code = countryCode.toUpperCase();
  
  // German speaking
  if (['DE', 'AT', 'CH', 'LI'].includes(code)) return 'de';
  
  // Serbian speaking (Serbia, Bosnia, Montenegro)
  if (['RS', 'BA', 'ME'].includes(code)) return 'sr';
  
  // Spanish speaking (Spain + LatAm)
  if (['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR'].includes(code)) return 'es';
  
  // English default for others like US, GB, AU, CA... or anything else unrecognized if we want a fallback
  // The prompt said: "añade los idiomas ingles, aleman y serbio, por defecto español"
  // So English for specifically English countries, and default to Spanish for the rest?
  // Actually, usually English is a better global fallback, but the user said "por defecto español".
  // So we will set English for English speaking countries, and default to Spanish for anything else.
  if (['US', 'GB', 'CA', 'AU', 'NZ', 'IE', 'ZA'].includes(code)) return 'en';
  
  // Return null to signify fallback to default
  return null;
}

async function detectLanguage() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    
    if (data.country_code) {
      const detected = mapCountryToLang(data.country_code);
      if (detected) {
        currentLang = detected;
      }
    }
  } catch (error) {
    console.error('No se pudo detectar el país basado en la IP:', error);
    // currentLang stays 'es' (default)
  }
  
  translateStaticElements();
}

function translateStaticElements() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = t(key);
  });
}
