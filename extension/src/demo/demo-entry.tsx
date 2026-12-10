import { createRoot } from "react-dom/client";
import { DemoRoot } from "./DemoRoot";
import { DEMO_SYMBOL_BASE } from "./demo-assets";
import { ManaSymbolBaseContext } from "../ui/components/ManaCostIcons";
import panelStyles from "../ui/panel.css";

const styleTag = document.createElement("style");
styleTag.textContent = panelStyles;
document.head.appendChild(styleTag);

const mountPoint = document.getElementById("root");
if (mountPoint) {
  // Offline: the mana symbols are the demo's own copies.
  createRoot(mountPoint).render(
    <ManaSymbolBaseContext.Provider value={DEMO_SYMBOL_BASE}>
      <DemoRoot />
    </ManaSymbolBaseContext.Provider>,
  );
}
