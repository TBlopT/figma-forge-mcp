// Design tokens as real Figma variables with two modes, then a frame bound to them.
// Switch the frame's mode in Figma and watch it re-theme.
//   bun client/forge.ts examples/03-tokens.ts --channel <code>
export default async (send: any) => {
  await send("create_variables", {
    collection: "Theme", modes: ["Dark", "Light"],
    vars: [
      { name: "color/bg", type: "COLOR", values: ["#211824", "#F6F3EF"] },
      { name: "color/text", type: "COLOR", values: ["#FFF1E6", "#211824"] },
      { name: "color/accent", type: "COLOR", values: ["#FFB38A", "#C8704A"] },
      { name: "space/md", type: "FLOAT", values: [16, 16], scopes: ["GAP"] },
      { name: "radius/card", type: "FLOAT", values: [20, 20], scopes: ["CORNER_RADIUS"] },
    ],
  });
  return send("build_tree", { tree: {
    type: "FRAME", name: "Themed", x: 0, y: 0, w: 320, sizeV: "HUG", radius: 20, fillVar: "color/bg",
    layout: { mode: "VERTICAL", gap: 12, pad: 24 },
    children: [
      { type: "TEXT", name: "Title", fillVar: "color/text", text: { chars: "Tokens, not hex codes", font: "Inter", weight: "SemiBold", size: 20 } },
      { type: "RECT", name: "Accent", h: 6, w: 80, radius: 3, fillVar: "color/accent" },
    ],
  } });
};
