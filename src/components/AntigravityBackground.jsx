import Antigravity from "./Antigravity";

export default function AntigravityBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0
      }}
    >
      <Antigravity />
    </div>
  );
}