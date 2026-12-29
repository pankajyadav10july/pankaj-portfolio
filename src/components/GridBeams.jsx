import { useState } from "react";

const CELL = 40; // must match background-size in .grid-bg

const randomLine = (vertical) => {
  const length = vertical ? window.innerWidth : window.innerHeight;
  return Math.floor(Math.random() * (length / CELL)) * CELL;
};

function Beam({ vertical }) {
  const [line, setLine] = useState(() => randomLine(vertical));
  const [timing] = useState(() => ({
    animationDuration: `${3 + Math.random() * 4}s`,
    animationDelay: `${Math.random() * 5}s`,
  }));

  return (
    <span
      className={vertical ? "beam beam-v" : "beam beam-h"}
      style={{ ...timing, [vertical ? "left" : "top"]: line }}
      onAnimationIteration={() => setLine(randomLine(vertical))}
    />
  );
}

export default function GridBeams() {
  return Array.from({ length: 8 }, (_, i) => <Beam key={i} vertical />);
}