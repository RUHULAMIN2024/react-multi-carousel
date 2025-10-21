import { createRoot } from "react-dom/client";
import "./style.scss";
import Style from "./Components/Common/Style";
import Slider from "./Components/Common/Slider";

document.addEventListener("DOMContentLoaded", () => {
  const blockNameEls = document.querySelectorAll(
    ".wp-block-rarmc-react-multi-carousel"
  );
  blockNameEls.forEach((blockNameEl) => {
    const attributes = JSON.parse(blockNameEl.dataset.attributes);
    const isPremium = window.rarmcIsPremium || false;

    createRoot(blockNameEl).render(
      <>
        <Style attributes={attributes} id={blockNameEl.id} />

        <Slider
          attributes={attributes}
          isPremium={isPremium}
          isEditor={false}
        />
      </>
    );

    blockNameEl?.removeAttribute("data-attributes");
  });
});
