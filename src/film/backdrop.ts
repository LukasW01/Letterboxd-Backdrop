import { CSS_URL_REGEX, IMG_REGEX } from '../util/regex';

export const getBackdrop = (): string | null => {
    const url = document.getElementById('backdrop')
        ?.querySelector<HTMLElement>('.js-backdrop-image')
        ?.style.backgroundImage.match(CSS_URL_REGEX)
        ?.[1] || document.getElementById('backdrop')?.dataset.backdrop
    if (url && IMG_REGEX.test(url)) {
        return url;
    } else {
        return null;
    }
};

export const subscribeBackdrop = (callback: () => void): (() => void) => {
    const observer = new MutationObserver(callback);
    if (document.getElementById('backdrop')) {
        observer.observe(document.getElementById('backdrop')!, { subtree: true, attributes: true, attributeFilter: ['style', 'data-backdrop'] });
    }

    return () => observer.disconnect();
};
