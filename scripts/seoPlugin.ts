import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';

interface StaticRouteSeo {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  imageRelPath?: string;
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_SITE_URL = 'https://ck-immobilier-site.vercel.app';

const getSiteUrl = () => (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

const escapeHtmlAttr = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const encodeAssetUrl = (siteUrl: string, fileName: string) => {
  const encodedPath = fileName
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `${siteUrl}/${encodedPath}`;
};

const replaceTag = (html: string, pattern: RegExp, replacement: string) =>
  pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', `  ${replacement}\n  </head>`);

const sha256 = (filePath: string) =>
  createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');

const buildRoutes = (siteUrl: string, resolveImage: (relPath?: string) => string): StaticRouteSeo[] => {
  const staticPages: StaticRouteSeo[] = [
    {
      path: '/catalogue',
      title: 'Tous nos biens — CK Immobilier',
      description: "Vente, location et nuits en auberge à Douala, Yaoundé et dans l'Ouest.",
      ogType: 'website',
    },
    {
      path: '/equipe',
      title: "L'agence — CK Immobilier",
      description:
        "CK Immobilier SARL gère en direct un petit nombre de biens : un immeuble à Yaoundé, des appartements à Douala et deux auberges sur la route de l'Ouest. Nous préférons en avoir peu, et les connaître par cœur.",
      ogType: 'website',
      imageRelPath: 'assets/branding/colbert_kouatcho.webp',
    },
    {
      path: '/galerie',
      title: "Galerie — l'équipe CK Immobilier sur le terrain",
      description:
        "L'équipe au bureau de Yaoundé et sur le terrain, dans les biens que nous proposons à Douala, Yaoundé et sur la route de l'Ouest.",
      ogType: 'website',
      imageRelPath: 'assets/gallery/equipe-cour.webp',
    },
    {
      path: '/contact',
      title: 'Contact — CK Immobilier',
      description: 'Le plus rapide reste WhatsApp. On répond sous 24 h, du lundi au samedi.',
      ogType: 'website',
    },
    {
      path: '/mentions-legales',
      title: 'Mentions légales — CK Immobilier',
      description: 'Informations légales relatives à la société CK Immobilier SARL.',
      ogType: 'website',
    },
    {
      path: '/confidentialite',
      title: 'Confidentialité — CK Immobilier',
      description: 'Ce que nous faisons des informations que vous nous transmettez.',
      ogType: 'website',
    },
    {
      path: '/charte-ethique',
      title: 'Charte éthique — CK Immobilier',
      description: 'Les règles que nous appliquons à chaque transaction.',
      ogType: 'website',
    },
  ];

  const propertyConfigs = [
    {
      id: '1',
      title: 'Immeuble CK Golf',
      city: 'Yaoundé',
      district: 'Golf',
      listingType: 'SALE' as const,
      price: 350_000_000,
      lat: 3.8912,
      lng: 11.5243,
      description:
        "Immeuble récent dans le quartier résidentiel du Golf, à Yaoundé. Finitions soignées, parking privatif et vue dégagée. Le titre foncier a été contrôlé à la conservation foncière ; la copie vous est remise avant toute avance.",
      imageRelPath: 'assets/properties/immeuble_golf/WhatsApp Image 2026-07-22 at 18.09.43 (1).webp',
    },
    {
      id: '2',
      title: 'Appartement climatisé, Logpom',
      city: 'Douala',
      district: 'Logpom, Carrefour Bassong',
      listingType: 'RENT' as const,
      price: 200_000,
      lat: 4.0754,
      lng: 9.7421,
      description:
        "Appartement neuf à Logpom, au carrefour Bassong. Toutes les pièces sont climatisées. Chaque logement a sa propre cour fermée, son compteur ENEO prépayé et l'eau courante en continu.",
      imageRelPath: 'assets/properties/chambre_douala/WhatsApp Image 2026-07-17 at 18.03.47.webp',
    },
    {
      id: '3',
      title: 'Auberge CK Bamena',
      city: 'Ouest',
      district: 'Bamena, en bordure de route',
      listingType: 'NIGHT' as const,
      price: 10_000,
      lat: 5.1523,
      lng: 10.2311,
      description:
        "Auberge en bordure de la route principale à Bamena. Chambre simple à 10 000 FCFA la nuit, chambre VIP à 15 000 FCFA. Cadre calme, propre, surveillé jour et nuit.",
      imageRelPath: 'assets/properties/auberge_bamena/facade.webp',
    },
    {
      id: '4',
      title: 'Duplex, Immeuble CK Golf',
      city: 'Yaoundé',
      district: 'Golf',
      listingType: 'RENT' as const,
      price: 350_000,
      lat: 3.8925,
      lng: 11.5232,
      description:
        "Grand duplex dans l'Immeuble CK du quartier Golf. Salons spacieux, cuisine équipée, terrasse privative et garage couvert.",
      imageRelPath: 'assets/properties/immeuble_golf/WhatsApp Image 2026-07-22 at 18.09.42.webp',
    },
    {
      id: '5',
      title: 'Auberge CK Bangou',
      city: 'Ouest',
      district: 'Bangou (Bagnou), en bordure de route',
      listingType: 'NIGHT' as const,
      price: 5_000,
      lat: 5.2411,
      lng: 10.2845,
      description:
        "Auberge en bordure de route à Bangou (Bagnou). Chambre simple propre et calme à 5 000 FCFA la nuit, douche et WC carrelés. Espace surveillé 24 h/24 et parking pour votre véhicule.",
      imageRelPath: 'assets/properties/bangou_auberge/WhatsApp Image 2026-07-25 at 11.10.47 (1).webp',
    },
    {
      id: '6',
      title: 'Appartement 3 chambres, Carrefour Bassong',
      city: 'Douala',
      district: 'Logpom, Carrefour Bassong',
      listingType: 'RENT' as const,
      price: 200_000,
      lat: 4.076,
      lng: 9.743,
      description:
        'Appartement calme au carrefour Bassong. Salon lumineux, toutes les pièces climatisées, cuisine équipée. Convient aux familles comme aux professionnels.',
      imageRelPath: 'assets/properties/general/WhatsApp Image 2026-07-17 at 18.03.41 (3).webp',
    },
  ];

  const propertyPages: StaticRouteSeo[] = propertyConfigs.map((prop) => {
    const pageUrl = `${siteUrl}/property/${prop.id}`;
    const imageUrl = resolveImage(prop.imageRelPath);
    return {
      path: `/property/${prop.id}`,
      title: `${prop.title}, ${prop.city} — CK Immobilier`,
      description: prop.description,
      ogType: 'article',
      imageRelPath: prop.imageRelPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': prop.listingType === 'NIGHT' ? 'LodgingBusiness' : 'RealEstateListing',
        name: prop.title,
        description: prop.description,
        url: pageUrl,
        image: [imageUrl],
        address: {
          '@type': 'PostalAddress',
          streetAddress: prop.district,
          addressLocality: prop.city,
          addressCountry: 'CM',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: prop.lat,
          longitude: prop.lng,
        },
        offers: {
          '@type': 'Offer',
          price: prop.price,
          priceCurrency: 'XAF',
          availability: 'https://schema.org/InStock',
          url: pageUrl,
        },
      },
    };
  });

  return [...staticPages, ...propertyPages];
};

/**
 * Génère une page HTML statique par route publique dans dist/ afin que les robots
 * d'indexation et aperçus WhatsApp/Facebook/X reçoivent les bonnes balises sans JS.
 */
export const seoPrerenderPlugin = (): Plugin => {
  let config: ResolvedConfig;

  return {
    name: 'ck-seo-prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir);
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');
      const siteUrl = getSiteUrl();
      const assetsDir = path.join(outDir, 'assets');
      const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];

      const hashToEmittedFile = new Map<string, string>();
      const getEmittedHash = (fileName: string) => {
        if (!hashToEmittedFile.has(fileName)) {
          hashToEmittedFile.set(fileName, sha256(path.join(assetsDir, fileName)));
        }
        return hashToEmittedFile.get(fileName)!;
      };

      const resolveImage = (relPath?: string): string => {
        if (!relPath) return `${siteUrl}/logo.png`;
        const fileName = relPath.split('/').pop() ?? '';
        const dotIndex = fileName.lastIndexOf('.');
        const stem = dotIndex >= 0 ? fileName.slice(0, dotIndex) : fileName;
        const ext = dotIndex >= 0 ? fileName.slice(dotIndex) : '';
        const prefix = `${stem}-`;

        const byStem = assetFiles.find((name) => name.startsWith(prefix) && name.endsWith(ext));
        if (byStem) return encodeAssetUrl(siteUrl, `assets/${byStem}`);

        // Si Vite/Rolldown a dédupliqué deux images identiques sous un seul nom, on retrouve le fichier par hash.
        const sourcePath = path.join(config.root, 'src', relPath);
        if (fs.existsSync(sourcePath)) {
          const sourceHash = sha256(sourcePath);
          const byHash = assetFiles.find(
            (name) => name.endsWith(ext) && getEmittedHash(name) === sourceHash,
          );
          if (byHash) return encodeAssetUrl(siteUrl, `assets/${byHash}`);
        }

        return `${siteUrl}/logo.png`;
      };

      const routes = buildRoutes(siteUrl, resolveImage);

      for (const route of routes) {
        const canonical = `${siteUrl}${route.path}`;
        const imageUrl = resolveImage(route.imageRelPath);
        const safeTitle = escapeHtmlAttr(route.title);
        const safeDescription = escapeHtmlAttr(route.description);

        let html = baseHtml;
        html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
        html = replaceTag(
          html,
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${safeDescription}" />`,
        );
        html = replaceTag(
          html,
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="${canonical}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:type" content="${route.ogType}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:url" content="${canonical}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:title" content="${safeTitle}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:description" content="${safeDescription}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:image" content="${imageUrl}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
          `<meta name="twitter:title" content="${safeTitle}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
          `<meta name="twitter:description" content="${safeDescription}" />`,
        );
        html = replaceTag(
          html,
          /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
          `<meta name="twitter:image" content="${imageUrl}" />`,
        );

        if (route.jsonLd) {
          const jsonLdTag = `  <script type="application/ld+json" data-seo-jsonld="page">${JSON.stringify(route.jsonLd)}</script>\n  </head>`;
          html = html.replace('</head>', jsonLdTag);
        }

        const outFile = path.join(outDir, `${route.path.slice(1)}.html`);
        fs.mkdirSync(path.dirname(outFile), { recursive: true });
        fs.writeFileSync(outFile, html, 'utf8');
      }
    },
  };
};
