import Aurora from "./Aurora";

export default function AuroraBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden"
      }}
    >
      <Aurora
        colorStops={["#3A29FF", "#FF94B9", "#FFD166"]}
        blend={0.5}
        amplitude={1.1}
        speed={0.6}
      />
    </div>
  );
}
