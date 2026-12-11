import type {AppProps} from 'next/app';
// Self-hosted typefaces (no runtime calls to font CDNs).
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource-variable/instrument-sans/wght.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/jetbrains-mono/wght.css';

export default function App({Component, pageProps}: AppProps) {
  return <Component {...pageProps}/>;
}
