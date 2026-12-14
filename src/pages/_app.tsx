import type {AppProps} from 'next/app';
// Self-hosted typefaces (no runtime calls to font CDNs). Archivo, Instrument Sans and JetBrains Mono are served
// from /fonts/ (scripts/sync-fonts.mjs) so _document can preload them; the rest are bundled here.
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';

export default function App({Component, pageProps}: AppProps) {
  return <Component {...pageProps}/>;
}
