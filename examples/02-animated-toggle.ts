// A real micro-interaction: a toggle component set wired with Smart Animate and a custom cubic-bezier.
// Press Present in Figma and click it.
//   bun client/forge.ts examples/02-animated-toggle.ts --channel <code>
const EASE = [0.22, 1, 0.36, 1];

const toggle = (on: boolean) => ({
  type: "COMPONENT", name: `State=${on ? "On" : "Off"}`, w: 64, h: 36, radius: 999,
  fills: [on ? "#29C5F6" : "#3A2B3E"],
  effects: [{ type: "INNER_SHADOW", color: "#000000", opacity: 0.25, y: 1, blur: 2 }],
  children: [{
    type: "ELLIPSE", name: "Knob", x: on ? 32 : 4, y: 4, w: 28, h: 28, fills: ["#FFFFFF"],
    effects: [{ type: "DROP_SHADOW", color: "#000000", opacity: 0.3, y: 2, blur: 4 }],
  }],
});

export default async (send: any) => {
  const off = await send("build_tree", { tree: { ...toggle(false), x: 0, y: 0 } });
  const on = await send("build_tree", { tree: { ...toggle(true), x: 100, y: 0 } });
  const set = await send("combine_variants", { ids: [off.id, on.id], name: "Toggle", layout: { mode: "HORIZONTAL", gap: 24, pad: 24 } });
  await send("set_reactions", { items: [
    { nodeId: off.id, reactions: [{ on: "click", to: on.id, nav: "CHANGE_TO", anim: "SMART_ANIMATE", duration: 0.35, easing: EASE }] },
    { nodeId: on.id, reactions: [{ on: "click", to: off.id, nav: "CHANGE_TO", anim: "SMART_ANIMATE", duration: 0.35, easing: EASE }] },
  ] });
  return { componentSet: set.id };
};
