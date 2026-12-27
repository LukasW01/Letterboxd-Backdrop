import ReactDOM from "react-dom/client";
import React, { useEffect, useSyncExternalStore } from "react";
import { getBackdrop, subscribeBackdrop } from "@/film/backdrop";
import useFilmStore from "@/film/filmStore";

export const Film: React.FC = () => {
  const { image, setValue, eventListener } = useFilmStore();
  const backdrop = useSyncExternalStore(subscribeBackdrop, getBackdrop);

  useEffect(() => eventListener(), [eventListener]);

  return (
    <button
      type="button"
      style={{ width: "100%" }}
      disabled={!backdrop || image === backdrop}
      onClick={() => backdrop && setValue(backdrop)}
    >
      {image === backdrop
        ? "Current profile backdrop"
        : "Use as profile backdrop"}
    </button>
  );
};

(async (): Promise<void> => {
  if (!document.querySelector("#userpanel .js-actions-panel")) {
    return;
  }

  await useFilmStore.getState().loadValue();

  ReactDOM.createRoot(
    document
      .querySelector("#userpanel .js-actions-panel")!
      .appendChild(document.createElement("li")),
  ).render(<Film />);
})();
