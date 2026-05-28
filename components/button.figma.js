/**
 * ChatterTech Button — Figma Code Connect
 * Connect this component to the Figma design system Button.
 *
 * Figma node: update after creating in Figma via connector
 * url=https://www.figma.com/design/PLACEHOLDER/ChatterTech-AI?node-id=0-0
 */
import figma from "figma";

figma.connect(
  "<Button />",
  "https://www.figma.com/design/PLACEHOLDER/ChatterTech-AI?node-id=0-0",
  {
    props: {
      variant: figma.enum("Variant", {
        Primary: "primary",
        Ghost: "ghost",
      }),
      label: figma.string("Label"),
    },
    example: ({ variant, label }) => (
      `<a href="#" class="btn btn-${variant}">${label}</a>`
    ),
  }
);

export default function Button({ variant = "primary", label, href = "#" }) {
  return `<a href="${href}" class="btn btn-${variant}">${label}</a>`;
}
