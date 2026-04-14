export default function Marquee() {
  const items = "IT & DIGITAL ◆ COMMUNICATION ◆ RESSOURCES HUMAINES ◆ CONSEIL STRATÉGIQUE ◆ ";
  return (
    <div className="border-y border-border-soft py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-xs tracking-[0.3em] text-text-muted mx-4">{items}</span>
        ))}
      </div>
    </div>
  );
}