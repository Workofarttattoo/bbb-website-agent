/**
 * ChatterTech Agent Card — Figma Code Connect
 *
 * url=https://www.figma.com/design/PLACEHOLDER/ChatterTech-AI?node-id=0-0
 */
import figma from "figma";

figma.connect(
  "<AgentCard />",
  "https://www.figma.com/design/PLACEHOLDER/ChatterTech-AI?node-id=0-0",
  {
    props: {
      type: figma.enum("Agent Type", {
        Receptionist: "receptionist",
        Assistant: "assistant",
        Sales: "sales",
        Custom: "custom",
      }),
      title: figma.string("Title"),
      description: figma.string("Description"),
    },
    example: ({ type, title, description }) => (
      `<article class="agent-card ${type}"><h3>${title}</h3><p>${description}</p></article>`
    ),
  }
);

export default function AgentCard({ type, title, description, capabilities = [] }) {
  const caps = capabilities.map((c) => `<li>${c}</li>`).join("");
  return `<article class="agent-card ${type}" data-component="AgentCard">
    <h3>${title}</h3>
    <p>${description}</p>
    <ul class="agent-capabilities">${caps}</ul>
  </article>`;
}
