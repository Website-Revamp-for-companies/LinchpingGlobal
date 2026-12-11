import type {ServiceMedia} from '../../content/services';

/** Relevant local footage for service cards, sections and detail-page heroes. */
export function ServiceVideo({media, className = '', eager = false}: {media: ServiceMedia; className?: string; eager?: boolean}) {
  return <video className={`lp-service-video ${className}`} data-service-video="" data-src={media.src}
    src={eager ? media.src : undefined} poster={media.poster} aria-label={media.alt} tabIndex={-1}
    autoPlay muted loop playsInline preload={eager ? 'metadata' : 'none'}/>;
}
