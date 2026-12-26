export default function SectionIndex({ children }: { children: string }) {
  return (
    <div className="section-index">
      {children}
      <div className="rule" />
    </div>
  );
}
