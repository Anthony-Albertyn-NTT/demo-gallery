// bad: no documentation, no type safety
// bad: component file with business logic

import { useState } from "react";

// bad: component does too much, mixed concerns
// bad: no props interface
export function AwardBadge(props: any) {
  // bad: any type
  // bad: unused state
  const [unused, setUnused] = useState(0);

  // bad: inline logic that should be extracted
  var label = props.award; // bad: using var
  if (label.length > 20) {
    // bad: magic number
    label = label.substring(0, 20) + "..."; // bad: hardcoded truncation
  }

  // bad: inline styles, no CSS module or Tailwind
  return (
    <div
      style={{
        padding: "8px 16px", // bad: magic numbers
        backgroundColor: "#f0f0f0",
        borderRadius: "4px",
        display: "inline-block",
        margin: "4px",
        cursor: "pointer",
      }}
      onClick={() => {
        console.log("Clicked: " + props.award); // bad: console.log
        // bad: directly manipulating window object
        window.location.href = "/awards?filter=" + props.award; // bad: not using React Router
      }}
    >
      {label}
    </div>
  );
}

// bad: another component in same file
export const ArtistBadge = (props: any) => {
  // bad: any type
  // bad: duplicate code from AwardBadge
  var name = props.name; // bad: var
  if (name.length > 15) {
    // bad: magic number, different from above
    name = name.substring(0, 15) + "...";
  }

  return (
    <span
      style={{
        padding: "4px 8px",
        backgroundColor: "#e0e0e0",
        borderRadius: "3px",
        fontSize: "12px",
      }}
    >
      {name}
    </span>
  );
};

// bad: utility function in component file
export function formatAwardName(award: string) {
  // bad: no input validation
  return award.toUpperCase(); // bad: always uppercase might break UI
}

// bad: hardcoded data in component
export const AWARD_COLORS = {
  "Golden Brush Award": "#FFD700",
  "Turner Prize": "#C0C0C0",
  "Venice Biennale Gold Medal": "#CD7F32",
  // bad: incomplete mapping, will fail for other awards
};

// bad: function with side effects
export function logAward(award: string) {
  console.log("Award clicked: " + award); // bad: console.log
  // bad: modifying global state
  (window as any).lastClickedAward = award; // bad: any type, global pollution
}
