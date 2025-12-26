export default function SidebarHeader({ projectName }: { projectName: string }) {
  return (
    <div style={{ padding: "16px 20px", borderBottom: "1px solid #222" }}>
      <h1 style={{ fontSize: "20px", fontWeight: 700 }}>Gym Builder</h1>
      <div style={{ color: "#aaa", fontSize: "13px" }}>
        Project: <span style={{ color: "#fff" }}>{projectName}</span>
      </div>
    </div>
  );
}
