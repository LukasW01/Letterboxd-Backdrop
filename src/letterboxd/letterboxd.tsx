import ReactDOM from "react-dom/client";
import React from "react";
import polyfill from "webextension-polyfill";
import { tryCatch } from "../util/throw";

type Backdrop = {
  url: string;
};

export const Backdrop: React.FC<Backdrop> = (props: Backdrop) => {
  return (
    <div
      id="backdrop"
      className="backdrop-wrapper -loaded"
      data-backdrop={props.url}
      data-backdropmobile={props.url}
      data-backdrop2x={props.url}
      data-offset="0"
    >
      <div
        className="backdropimage js-backdrop-image"
        style={{
          backgroundImage: `url(${props.url})`,
          backgroundPosition: "center -70px",
        }}
      ></div>
      <div
        className="backdropimage js-backdrop-image"
        style={{
          backgroundPosition: "center 0",
          backgroundImage: `url(${props.url})`,
        }}
      ></div>
      <div className="backdropmask js-backdrop-fade"></div>
    </div>
  );
};

(async (): Promise<void> => {
  const [error, result] = (await tryCatch(
    polyfill.storage.local.get("image"),
  )) as [Error, Record<string, string>];
  if (error) {
    console.error(error);
    return;
  }

  if (result) {
    const [error, response] = (await tryCatch(fetch(result.image))) as [
      Error,
      Response,
    ];
    if (error) {
      console.error(error);
      return;
    }

    if (response.status === 200) {
      const bodyElement: boolean =
        document.querySelector("body")?.classList.contains("my-own-page") ??
        false;
      const activeNavItem: string | null | undefined = document
        .querySelector(".navitem.-active")
        ?.querySelector(".navlink")?.textContent;

      if (activeNavItem === "Profile" && bodyElement) {
        document.body.classList.add("backdropped", "backdrop-loaded");
        document.getElementById("content")?.classList.add("-backdrop");

        ReactDOM.createRoot(
          document.querySelector(".backdrop-container") ||
            (() => {
              return document.body.appendChild(
                Object.assign(document.createElement("div"), {
                  classList: ["backdrop-container"],
                }),
              );
            })(),
        ).render(<Backdrop url={result.image} />);
      }
    }
  }
})();
