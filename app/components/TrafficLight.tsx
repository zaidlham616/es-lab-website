import { useEffect, useState } from "react";

// Cycle: cars green (people wait) -> yellow -> cars red (people walk) -> back
type Phase = "go" | "slow" | "stop";

const SEQUENCE: { phase: Phase; ms: number }[] = [
  { phase: "go", ms: 3000 },
  { phase: "slow", ms: 1500 },
  { phase: "stop", ms: 3000 },
  { phase: "slow", ms: 1500 },
];

export default function TrafficLight() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(
      () => setI((prev) => (prev + 1) % SEQUENCE.length),
      SEQUENCE[i].ms
    );
    return () => clearTimeout(t);
  }, [i]);

  const phase = SEQUENCE[i].phase;
  const carsMoving = phase === "go";
  const peopleWalk = phase === "stop";

  return (
    <div className="tl-stage">
      {/* the traffic light itself */}
      <div>
        <div className="traffic-light">
          <div className={`tl-lamp red ${phase === "stop" ? "on" : ""}`} />
          <div className={`tl-lamp yellow ${phase === "slow" ? "on" : ""}`} />
          <div className={`tl-lamp green ${phase === "go" ? "on" : ""}`} />
        </div>
        <div className="tl-label">
          {phase === "go" ? "GO" : phase === "slow" ? "SLOW" : "STOP"}
        </div>
      </div>

      {/* pedestrian */}
      <div style={{ textAlign: "center" }}>
        <div className={`tl-pedestrian ${peopleWalk ? "walk" : ""}`}>🚶</div>
        <div className="tl-label">
          {peopleWalk ? "walk" : "wait"}
        </div>
      </div>

      {/* road with cars */}
      <div className={`tl-road ${carsMoving ? "" : "stopped"}`}>
        <span className="tl-car" style={{ animationDuration: "2.4s" }}>🚗</span>
        <span
          className="tl-car"
          style={{ animationDuration: "2.4s", animationDelay: "1.2s" }}
        >
          🚙
        </span>
      </div>
    </div>
  );
}
