// A product card built in ONE build_tree call: auto-layout, gradients, layered shadows, any font.
//   bun client/forge.ts examples/01-product-card.ts --channel <code>
export default async (send: any) => {
  const card = {
    type: "FRAME", name: "Card/Product", w: 360, sizeV: "HUG", radius: 28, clip: true,
    fills: [{ type: "GRADIENT_LINEAR", angle: 90, stops: [{ pos: 0, color: "#2F2333" }, { pos: 1, color: "#211824" }] }],
    strokes: [{ color: "#FFFFFF", opacity: 0.07 }], strokeAlign: "INSIDE",
    effects: [
      { type: "INNER_SHADOW", color: "#FFFFFF", opacity: 0.06, y: 1 },
      { type: "DROP_SHADOW", color: "#0A070B", opacity: 0.25, y: 2, blur: 4 },
      { type: "DROP_SHADOW", color: "#0A070B", opacity: 0.35, y: 40, blur: 90, spread: -20 },
    ],
    layout: { mode: "VERTICAL", gap: 20, pad: [12, 12, 28, 12] },
    children: [
      { type: "FRAME", name: "Media", h: 240, sizeH: "FILL", radius: 18,
        fills: [{ type: "GRADIENT_RADIAL", cx: 0.5, cy: 0.4, rx: 0.7, ry: 0.6, stops: [{ pos: 0, color: "#54435A" }, { pos: 1, color: "#1A131D" }] }] },
      { type: "FRAME", name: "Text", sizeH: "FILL", sizeV: "HUG", layout: { mode: "VERTICAL", gap: 8, pad: [0, 12] }, children: [
        { type: "TEXT", name: "Title", sizeH: "FILL", text: { chars: "Desk companion", font: "Inter", weight: "SemiBold", size: 20, letterSpacing: -2, color: "#FFF1E6" } },
        { type: "TEXT", name: "Body", sizeH: "FILL", text: { chars: "Designed in one call: auto-layout, gradients, layered shadows and real typography.", font: "Inter", size: 15, lineHeight: 23, color: "#C8AFA8" } },
      ] },
      { type: "FRAME", name: "Button", sizeH: "HUG", sizeV: "HUG", radius: 999, layout: { mode: "HORIZONTAL", pad: [14, 24] },
        fills: [{ type: "GRADIENT_LINEAR", angle: 90, stops: [{ pos: 0, color: "#FFC3A0" }, { pos: 1, color: "#FFB38A" }] }],
        effects: [{ type: "INNER_SHADOW", color: "#FFFFFF", opacity: 0.5, y: 1 }, { type: "DROP_SHADOW", color: "#3A1A10", opacity: 0.35, y: 8, blur: 22, spread: -8 }],
        children: [{ type: "TEXT", name: "Label", text: { chars: "Add to cart", font: "Inter", weight: "Medium", size: 15, color: "#211824" } }] },
    ],
  };
  return send("build_tree", { tree: { ...card, x: 0, y: 0 } });
};
