"use client";
import { useState } from "react";
import { projects } from "../../components/data";
import { Grid } from "../../components/work";
export default function Filter() {
  const [filter, set] = useState("All");
  return (
    <>
      <div className="flex gap-6 my-8">
        {["All", "Web", "Mobile"].map((name) => (
          <button
            key={name}
            aria-pressed={filter === name}
            onClick={() => set(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <Grid
        items={projects.filter((p) => filter === "All" || p.type === filter)}
      />
    </>
  );
}
