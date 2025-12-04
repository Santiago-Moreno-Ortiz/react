export default function Button({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} style={{ padding: "8px 12px", borderRadius: 6, cursor: "pointer", background:"#0ea5e9", color:"#fff", border:"none" }}>
      {children}
    </button>
  );
}

