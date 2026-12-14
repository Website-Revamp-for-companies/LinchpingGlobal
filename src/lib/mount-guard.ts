import {mountNativeInteractions} from './native-interactions.mjs';

/**
 * Mount the page runtime without letting a failure escape into React. An exception thrown from
 * a passive effect has no error boundary to land in, so React would unmount the whole page;
 * here the failure is logged and the content is shown in its final, static state instead.
 */
export function mountInteractionsSafely(): () => void {
  try {
    return mountNativeInteractions();
  } catch (error) {
    console.error('[linchpin] page interactions failed to start; showing static content', error);
    const root = document.documentElement;
    root.classList.add('no-reveal');
    root.classList.remove('js');
    document.querySelectorAll('[data-reveal]').forEach(node => node.classList.add('is-in'));
    return () => {};
  }
}
