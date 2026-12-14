import {useRef, useState} from 'react';
import {preconnect} from 'react-dom';

type Poster = {src: string; webp: string; small: string; smallWebp: string; width: number; height: number; alt: string};

/**
 * Lightweight YouTube facade. The page ships a self-hosted poster and a plain link to the video;
 * no YouTube script, iframe or cookie loads until the visitor asks to play. Without JavaScript
 * the link opens the video on YouTube.
 */
export function YouTubeFacade({id, title, label, poster}: {id: string; title: string; label: string; poster: Poster}) {
  const [playing, setPlaying] = useState(false);
  const warmed = useRef(false);
  const warm = () => {
    if (warmed.current) return;
    warmed.current = true;
    preconnect('https://www.youtube-nocookie.com');
    preconnect('https://www.google.com');
    preconnect('https://i.ytimg.com');
  };
  const watch = `https://www.youtube.com/watch?v=${id}`;
  return <div className={`lp-yt${playing ? ' is-playing' : ''}`}>
    {playing
      ? <iframe className="lp-yt__frame" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
      : <a className="lp-yt__facade" href={watch} aria-label={label} onPointerEnter={warm} onFocus={warm} onTouchStart={warm}
          onClick={e => {if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); warm(); setPlaying(true);}}>
          <picture>
            <source type="image/webp" srcSet={`${poster.smallWebp} 640w, ${poster.webp} 1280w`} sizes="(max-width: 720px) 92vw, 1100px"/>
            <img className="lp-yt__poster" src={poster.src} srcSet={`${poster.small} 640w, ${poster.src} 1280w`} sizes="(max-width: 720px) 92vw, 1100px"
              width={poster.width} height={poster.height} alt={poster.alt} loading="lazy" decoding="async"/>
          </picture>
          <span className="lp-yt__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8.5 5.8v12.4L18.6 12 8.5 5.8Z"/></svg></span>
          <span className="lp-yt__hint" aria-hidden="true">Play video · YouTube</span>
        </a>}
  </div>;
}
