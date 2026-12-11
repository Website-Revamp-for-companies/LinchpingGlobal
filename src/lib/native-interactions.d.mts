export function mountNativeInteractions(doc?: Document): () => void;
export function isOutsideMenu(event: Event, widget: Element): boolean;
export function composeMailto(to: string, subject: string, entries: Iterable<[string, FormDataEntryValue | string]>): string;
export function applyTheme(doc?: Document, theme?: 'light' | 'dark'): 'light' | 'dark';
