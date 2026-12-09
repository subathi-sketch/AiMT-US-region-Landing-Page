/** @jsxImportSource @/lib/document */

type Locale = 'en' | 'fr';

const copy = {
  en: {
    title: 'Book a free call',
    description: 'Tell us a little about your business and we’ll follow up to find a time for a 15-minute call.',
    name: 'Full name',
    email: 'Email address',
    company: 'Business name (optional)',
    website: 'Current website (optional)',
    details: 'What would you like help with? (optional)',
    submit: 'Request my free call',
    pending: 'Sending…',
    success: 'Your request was received. We’ll follow up by email to arrange a time.',
    error: 'We couldn’t save your request. Your details are still here. Please try again.',
    close: 'Close',
    home: 'Back to the homepage',
    javascript: 'Enable JavaScript to send a call request.',
  },
  fr: {
    title: 'Réserver un appel gratuit',
    description: 'Parlez-nous de votre entreprise. Nous vous recontacterons pour fixer un appel de 15 minutes.',
    name: 'Nom complet',
    email: 'Adresse e-mail',
    company: 'Nom de l’entreprise (facultatif)',
    website: 'Site internet actuel (facultatif)',
    details: 'Comment pouvons-nous vous aider ? (facultatif)',
    submit: 'Demander un appel gratuit',
    pending: 'Envoi…',
    success: 'Votre demande a été reçue. Nous vous recontacterons par e-mail pour fixer un créneau.',
    error: 'Impossible d’enregistrer votre demande. Vos informations sont conservées dans le formulaire. Réessayez.',
    close: 'Fermer',
    home: 'Retour à l’accueil',
    javascript: 'Activez JavaScript pour envoyer votre demande.',
  },
};

export function LandingCallToAction({ locale, placement }: { locale: Locale; placement: 'portfolio' | 'offer' }) {
  return (
    <div class="landing-call-cta" data-landing-cta={placement}>
      <a href={`/${locale}/book`}>{copy[locale].title}<span aria-hidden="true">→</span></a>
    </div>
  );
}

function CallRequestForm({ locale, modal }: { locale: Locale; modal?: boolean }) {
  const text = copy[locale];

  return (
    <div class="call-request-card">
      {modal && <button type="button" class="call-request-close" data-call-request-close="" aria-label={text.close}>×</button>}
      {modal ? <h2 id="call-request-title">{text.title}</h2> : <h1 id="call-request-title">{text.title}</h1>}
      <p class="call-request-description">{text.description}</p>
      <form
        method="post"
        data-call-request-form=""
        data-locale={locale}
        data-pending={text.pending}
        data-success={text.success}
        data-error={text.error}
      >
        <div class="call-request-fields">
          <label>{text.name}<input name="fullName" autocomplete="name" maxlength="120" required={true} /></label>
          <label>{text.email}<input name="email" type="email" autocomplete="email" maxlength="254" required={true} /></label>
          <label>{text.company}<input name="company" autocomplete="organization" maxlength="160" /></label>
          <label>{text.website}<input name="website" inputmode="url" autocomplete="url" maxlength="300" /></label>
          <label class="call-request-details">{text.details}<textarea name="details" rows="3" maxlength="2000" /></label>
        </div>
        <button type="submit" class="call-request-submit">{text.submit}</button>
        <p class="call-request-status" role="status" data-call-request-status="" />
        <noscript><p>{text.javascript}</p></noscript>
      </form>
    </div>
  );
}

export function CallRequestDialog({ locale }: { locale: Locale }) {
  return (
    <dialog class="call-request-dialog" aria-labelledby="call-request-title" data-call-request-dialog="" data-lenis-prevent="">
      <CallRequestForm locale={locale} modal={true} />
    </dialog>
  );
}

export function CallRequestPage({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <html lang={locale}>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{text.title} | AiMT</title>
        <link rel="icon" type="image/png" href="/icons/app/favicon-96.png" />
        <link rel="stylesheet" href="/aimt-brand.css" />
        <link rel="stylesheet" href="/aimt-call-request.css" />
        <script type="module" src="/aimt-call-request.js" />
      </head>
      <body class="call-request-page">
        <main class="call-request-main">
          <a class="call-request-home" href={`/${locale}`}>
            <img src="/aimt-logo.png" alt="AiMT" width="128" height="72" />
            <span>{text.home}</span>
          </a>
          <CallRequestForm locale={locale} />
        </main>
      </body>
    </html>
  );
}
