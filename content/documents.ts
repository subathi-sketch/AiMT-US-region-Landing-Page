import type { DocumentNode } from '@/lib/document/jsx-runtime';

type DocumentModule = { default: () => DocumentNode };

export const documents = new Map<string, () => Promise<DocumentModule>>([
  ["en", () => import("./en")],
  ["en/book", () => import("./en/book")],
  ["en/cookies", () => import("./en/cookies")],
  ["en/legal-notice", () => import("./en/legal-notice")],
  ["en/login", () => import("./en/login")],
  ["en/privacy", () => import("./en/privacy")],
  ["en/resources", () => import("./en/resources")],
  ["en/resources/diy-ai-website-builder-or-professional", () => import("./en/resources/diy-ai-website-builder-or-professional")],
  ["en/resources/monthly-website-review-checklist", () => import("./en/resources/monthly-website-review-checklist")],
  ["en/resources/small-business-website-brief", () => import("./en/resources/small-business-website-brief")],
  ["en/resources/switch-website-provider-checklist", () => import("./en/resources/switch-website-provider-checklist")],
  ["en/resources/website-subscription-vs-upfront-purchase", () => import("./en/resources/website-subscription-vs-upfront-purchase")],
  ["en/sitemap", () => import("./en/sitemap")],
  ["en/terms", () => import("./en/terms")],
  ["fr", () => import("./fr")],
  ["fr/book", () => import("./fr/book")],
  ["fr/cookies", () => import("./fr/cookies")],
  ["fr/legal-notice", () => import("./fr/legal-notice")],
  ["fr/login", () => import("./fr/login")],
  ["fr/privacy", () => import("./fr/privacy")],
  ["fr/resources", () => import("./fr/resources")],
  ["fr/resources/cahier-des-charges-site-vitrine", () => import("./fr/resources/cahier-des-charges-site-vitrine")],
  ["fr/resources/changer-prestataire-site-internet", () => import("./fr/resources/changer-prestataire-site-internet")],
  ["fr/resources/creer-site-soi-meme-ia-ou-professionnel", () => import("./fr/resources/creer-site-soi-meme-ia-ou-professionnel")],
  ["fr/resources/site-internet-abonnement-ou-achat", () => import("./fr/resources/site-internet-abonnement-ou-achat")],
  ["fr/resources/suivi-site-vitrine-apres-mise-en-ligne", () => import("./fr/resources/suivi-site-vitrine-apres-mise-en-ligne")],
  ["fr/sitemap", () => import("./fr/sitemap")],
  ["fr/terms", () => import("./fr/terms")],
]);
