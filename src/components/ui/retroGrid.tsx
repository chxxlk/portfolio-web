export default function RetroGrid() {
  return (
    <div
      className="
        pointer-events-none
        absolute
        inset-0
        opacity-20
      "
      style={{
        backgroundImage: `
          linear-gradient(to right, #00ff99 1px, transparent 1px),
          linear-gradient(to bottom, #00ff99 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    />
  );
}
