/** @jsxImportSource @/lib/document */
import { portfolioProjects } from '@/public/media/portfolio/projects.js';

export function PortfolioImages({ locale }: { locale: 'en' | 'fr' }) {
  const cards = portfolioProjects.map((project) => {
    const image = `/media/portfolio/${project.id}`;

    return (
      <li class="overflow-clip rounded-media">
        <a href={project.href} target={project.href ? '_blank' : undefined} rel={project.href ? 'noopener' : undefined}>
          <picture>
            <source type="image/avif" media="(max-width: 47.999rem)" srcset={`${image}-m.avif`} />
            {' '}
            <source type="image/webp" media="(max-width: 47.999rem)" srcset={`${image}-m.webp`} />
            {' '}
            <source type="image/avif" srcset={`${image}.avif`} />
            {' '}
            <img
              class="block h-auto w-full"
              data-gallery-print=""
              src={`${image}.webp`}
              alt={project[locale]}
              width="1440"
              height="810"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </a>
      </li>
    );
  });

  return { html: cards.map((card) => card.html).join('') };
}
