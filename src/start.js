import { createStart } from "@tanstack/react-start";

// Standalone SSR: no Base44 middleware. The public pages and lead forms do not need it;
// lead forms are sent to the PHP backend instead.
export const startInstance = createStart(() => ({}));
