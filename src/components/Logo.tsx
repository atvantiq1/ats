/**
 * Brand mark drawn after the ring-of-nodes symbol in the client's company profile:
 * a central hub joined to eight nodes. Stand-in until an original logo file is supplied.
 */
export function LogoMark({ className }: { className?: string }) {
  const nodes = Array.from({ length: 8 }, (_, index) => {
    const angle = (index / 8) * Math.PI * 2 - Math.PI / 2;
    return { x: 16 + Math.cos(angle) * 11, y: 16 + Math.sin(angle) * 11, big: index % 2 === 0 };
  });

  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      {nodes.map((node) => (
        <path
          key={`${node.x}-${node.y}`}
          d={`M16 16L${node.x.toFixed(2)} ${node.y.toFixed(2)}`}
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
      ))}
      {nodes.map((node) => (
        <circle
          key={`n-${node.x}-${node.y}`}
          cx={node.x.toFixed(2)}
          cy={node.y.toFixed(2)}
          r={node.big ? 3 : 2.25}
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
      <circle cx="16" cy="16" r="3.5" fill="currentColor" />
    </svg>
  );
}
