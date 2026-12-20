/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://jv-tuinberegening.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://jv-tuinberegening.nick-c6f.workers.dev',
  name: 'JV Tuinberegening',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'JV Tuinberegening uit Essen plaatst automatische beregeningssystemen op maat en zorgt ook voor de aanleg van gazons en tuinen, klein of groot.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@jv-tuinberegening.be',
    phone: '+32 472 90 27 26',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Oude Baan 145',
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    vat: 'BE0738.519.594',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Over mij', href: '/over/' },
    { label: 'Diensten', href: '/diensten/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /** Diensten (footer en homepage), elk met een anker op de dienstenpagina */
  services: [
    { label: 'Tuinberegening', href: '/diensten/#tuinberegening' },
    { label: 'Aanleg gazon', href: '/diensten/#gazon' },
    { label: 'Aanleg tuin', href: '/diensten/#tuin' },
  ],

  /** Korte voorstelling in de footer */
  tagline: 'JV Tuinberegening plaatst automatische beregeningssystemen op maat en biedt daarnaast ook tuinaanleg voor zowel kleine als grote tuinen.',

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Vrijblijvende offerte', href: '/contact/' } as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@jv-tuinberegening.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'info@jv-tuinberegening.be', name: 'JV Tuinberegening website' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'mail.billiebranding.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'info@jv-tuinberegening.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek). Dit is de testsleutel van Cloudflare,
     * die altijd slaagt: vervangen door de echte sleutel per site.
     */
    turnstileSiteKey: '0x4AAAAAAG4xWbi2EBns4Hev',
  },

  /**
   * Bezoekersstatistieken gebeuren standaard via Cloudflare Web Analytics (zonder cookies,
   * automatisch ingevoegd door Cloudflare, aan te zetten per zone in het dashboard).
   * Google Analytics 4 en de Meta-pixel alleen als de klant het echt nodig heeft.
   * Allebei leeg = geen trackers en geen cookiebanner (standaard).
   * Eén ingevuld = cookiebanner verschijnt, het script laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-20',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: ['maps'] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool of een andere <Embed type="iframe">) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
