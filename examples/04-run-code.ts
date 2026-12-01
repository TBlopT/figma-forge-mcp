// The escape hatch: anything the Figma Plugin API can do, from your script or your agent.
//   bun client/forge.ts examples/04-run-code.ts --channel <code>
export default async (send: any) => send("run_code", {
  args: { points: 7 },
  code: `
    const star = figma.createStar();
    star.pointCount = args.points;
    star.innerRadius = 0.45;
    star.resize(120, 120);
    star.fills = [h.paint({ type: "GRADIENT_LINEAR", angle: 135, stops: [{ pos: 0, color: "#29C5F6" }, { pos: 1, color: "#F59E0B" }] })];
    star.effects = [h.effect({ type: "DROP_SHADOW", color: "#000000", opacity: 0.3, y: 12, blur: 30 })];
    figma.currentPage.appendChild(star);
    figma.viewport.scrollAndZoomIntoView([star]);
    return { id: star.id, points: star.pointCount };
  `,
});
