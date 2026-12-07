import useFilmStore from '../src/film/filmStore';
import polyfill from 'webextension-polyfill';

jest.mock('webextension-polyfill', () => ({
    storage: {
        local: {
            get: jest.fn(),
            set: jest.fn()
        },
        onChanged: {
            addListener: jest.fn(),
            removeListener: jest.fn()
        }
    }
}));

describe('FilmStore', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        useFilmStore.getState().setImage(undefined);
    });

    describe('loadValue', () => {
        it('should load image from storage', async () => {
            (polyfill.storage.local.get as jest.Mock).mockResolvedValue({ image: 'https://test.ltrbxd.com/test.jpg' });
            await useFilmStore.getState().loadValue();
            expect(useFilmStore.getState().image).toBe('https://test.ltrbxd.com/test.jpg');
        });

        it('should handle storage errors', async () => {
            const consoleError = jest.spyOn(console, 'error').mockImplementation();
            (polyfill.storage.local.get as jest.Mock).mockRejectedValue(new Error('Storage error'));
            await useFilmStore.getState().loadValue();
            expect(consoleError).toHaveBeenCalled();
            expect(useFilmStore.getState().image).toBeUndefined();
            consoleError.mockRestore();
        });
    });

    describe('setValue', () => {
        it('should save film backdrop to storage', async () => {
            (polyfill.storage.local.set as jest.Mock).mockResolvedValue(undefined);
            await useFilmStore.getState().setValue('https://test.ltrbxd.com/film.jpg');
            expect(polyfill.storage.local.set).toHaveBeenCalledWith({ image: 'https://test.ltrbxd.com/film.jpg' });
            expect(useFilmStore.getState().image).toBe('https://test.ltrbxd.com/film.jpg');
        });

        it('should keep current image on storage errors', async () => {
            const consoleError = jest.spyOn(console, 'error').mockImplementation();
            useFilmStore.getState().setImage('https://test.ltrbxd.com/test.jpg');
            (polyfill.storage.local.set as jest.Mock).mockRejectedValue(new Error('Storage error'));
            await useFilmStore.getState().setValue('https://test.ltrbxd.com/film.jpg');
            expect(consoleError).toHaveBeenCalled();
            expect(useFilmStore.getState().image).toBe('https://test.ltrbxd.com/test.jpg');
            consoleError.mockRestore();
        });
    });

    describe('watchValue', () => {
        it('should update image on storage changes', () => {
            useFilmStore.getState().eventListener();
            const listener = (polyfill.storage.onChanged.addListener as jest.Mock).mock.calls[0][0];

            listener({ image: { newValue: 'https://test.ltrbxd.com/popup.jpg' } });
            expect(useFilmStore.getState().image).toBe('https://test.ltrbxd.com/popup.jpg');

            listener({ image: { oldValue: 'https://test.ltrbxd.com/popup.jpg' } });
            expect(useFilmStore.getState().image).toBeUndefined();
        });

        it('should ignore unrelated storage changes', () => {
            useFilmStore.getState().setImage('https://test.ltrbxd.com/test.jpg');
            useFilmStore.getState().eventListener();
            const listener = (polyfill.storage.onChanged.addListener as jest.Mock).mock.calls[0][0];

            listener({ other: { newValue: 'value' } });
            expect(useFilmStore.getState().image).toBe('https://test.ltrbxd.com/test.jpg');
        });

        it('should remove listener on cleanup', () => {
            const unwatch = useFilmStore.getState().eventListener();
            const listener = (polyfill.storage.onChanged.addListener as jest.Mock).mock.calls[0][0];

            unwatch();
            expect(polyfill.storage.onChanged.removeListener).toHaveBeenCalledWith(listener);
        });
    });
});
