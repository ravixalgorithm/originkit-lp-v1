// OriginKit Builder: this design's pasted code waits in the .pasted.tsx file beside this one until everything it imports is in the project.
export default function WaitingDesign() {
  return (
    <section style={{ padding: "64px 24px", textAlign: "center", fontFamily: "system-ui, sans-serif", color: "#6b6b6b" }}>
      <p style={{ margin: 0, fontSize: 18, color: "#1a1a1a" }}>{"Empty States can't be drawn yet"}</p>
      <p style={{ margin: "8px 0 0", fontSize: 14 }}>{"Can't resolve '@/lib/motion-tokens': lib/motion-tokens isn't in the project."}</p>
      <p style={{ margin: "8px 0 0", fontSize: 14 }}>{"Can't resolve '@/registry/components/button/button': registry/components/button/button isn't in the project."}</p>
      <p style={{ margin: "8px 0 0", fontSize: 14 }}>{"Can't resolve './empty-states-art': components/canvas/empty-states-art isn't in the project."}</p>
      <p style={{ margin: "8px 0 0", fontSize: 14 }}>{"Can't resolve './empty-states.module.css': components/canvas/empty-states.module.css isn't in the project."}</p>
    </section>
  );
}
