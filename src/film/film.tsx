import ReactDOM from "react-dom/client";
import React, {useEffect} from "react";
import {getBackdrop} from "./backdrop";
import useFilmStore from "./filmStore";

type Film = {
    url: string;
};

export const Film: React.FC<Film> = (props: Film) => {
    const { image, setValue, eventListener } = useFilmStore();

    useEffect(() => eventListener(), [eventListener]);

    return (
        <button type="button" style={{ width: '100%' }} disabled={image === props.url} onClick={() => setValue(props.url)}>
            {image === props.url ? 'Current profile backdrop' : 'Use as profile backdrop'}
        </button>
    );
};

(async (): Promise<void> => {
    if (!document.querySelector('#userpanel .js-actions-panel')) {
        return;
    }

    await useFilmStore.getState().loadValue();

    ReactDOM.createRoot(document.querySelector('#userpanel .js-actions-panel')!.appendChild(document.createElement('li')))
        .render(<Film url={getBackdrop()!}/>);
})();
