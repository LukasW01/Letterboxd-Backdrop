import { subscribeBackdrop } from '../src/film/backdrop';

describe('subscribeBackdrop', () => {
    const element = {};
    const observe = jest.fn();
    const disconnect = jest.fn();
    const getElementById = jest.fn();
    const MutationObserver = jest.fn(() => ({ observe, disconnect }));

    beforeEach(() => {
        jest.clearAllMocks();
        Object.assign(globalThis, { document: { getElementById }, MutationObserver });
        getElementById.mockReturnValue(element);
    });

    it('should observe the backdrop element', () => {
        const callback = jest.fn();
        subscribeBackdrop(callback);
        expect(MutationObserver).toHaveBeenCalledWith(callback);
        expect(observe).toHaveBeenCalledWith(element, { subtree: true, attributes: true, attributeFilter: ['style', 'data-backdrop'] });
    });

    it('should not observe without a backdrop element', () => {
        getElementById.mockReturnValue(null);
        subscribeBackdrop(jest.fn());
        expect(observe).not.toHaveBeenCalled();
    });

    it('should disconnect observer on cleanup', () => {
        const unsubscribe = subscribeBackdrop(jest.fn());

        unsubscribe();
        expect(disconnect).toHaveBeenCalled();
    });
});
