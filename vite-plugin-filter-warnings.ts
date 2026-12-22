import { stripVTControlCharacters } from "node:util";
import type { Plugin } from "vite";

function isKnownWarning(message: string) {
  const text = stripVTControlCharacters(message);

  // Vue 3.5's nesting check predates customizable selects.
  if (text.includes("<button> cannot be child of <select>,")) {
    return (
      text.includes("Plugin: vite:vue") &&
      text.includes("/Forms/SelectField/SelectField.vue") &&
      text.includes("<selectedcontent")
    );
  }

  // Lightning CSS 1.33 doesn't recognize these CSS Overflow selectors yet.
  return (
    /^\[lightningcss minify\] 'scroll-(button|marker|marker-group)' is not recognized as a valid pseudo-element\./.test(text) ||
    text.startsWith("[lightningcss minify] 'target-current' is not recognized as a valid pseudo-class.")
  );
}

export const filterKnownWarnings: Plugin = {
  name: "filter-known-warnings",
  // Vitest supplies its own logger, so wrap the resolved one.
  configResolved({ logger }) {
    const warn = logger.warn.bind(logger);
    logger.warn = (message, options) => {
      if (!isKnownWarning(message)) warn(message, options);
    };
  },
};
