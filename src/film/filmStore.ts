import { tryCatch } from '../util/throw';
import polyfill, { Storage } from "webextension-polyfill";
import { create } from 'zustand';

interface FilmStore {
    image: string | undefined;
    setImage: (image: string | undefined) => void;
    loadValue: () => Promise<void>;
    setValue: (url: string) => Promise<void>;
    eventListener: () => () => void;
}

const useFilmStore = create<FilmStore>((set) => ({
    image: undefined,

    setImage: (image: string | undefined) => set(() => ({ image })),

    loadValue: async (): Promise<void> => {
        const [error, result] = await tryCatch(polyfill.storage.local.get('image')) as [Error, Record<string, string> | null];
        if (error) {
            console.error(error);
            return;
        }

        set({ image: result?.image });
    },

    setValue: async (url: string): Promise<void> => {
        const [error] = await tryCatch(polyfill.storage.local.set({ image: url }));
        if (error) {
            console.error(error);
            return;
        }

        set({ image: url });
    },

    eventListener: (): (() => void) => {
        const listener = (record: Record<string, Storage.StorageChange>): void => {
            if (record.image) {
                set({ image: record.image.newValue as string | undefined });
            }
        };

        polyfill.storage.onChanged.addListener(listener);

        return () => polyfill.storage.onChanged.removeListener(listener);
    }
}));

export default useFilmStore;
