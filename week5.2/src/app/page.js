"use client";
import React from "react";
import Mycart from "./components/mycart"; // components folder relative
import { events } from "./components/data"; // components folder relative

export default function Page() {
  return (
    <div style={{ width: "80%", margin: "50px auto" }}>
      {events.map((i) => (
        <Mycart
          key={i.id}
          id={i.id}
          image={i.image}
          title={i.title}
          date={i.date}
          address={i.address}
        />
      ))}
    </div>
  );
}