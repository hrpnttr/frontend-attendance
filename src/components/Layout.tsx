import Navbar from "./Navbar";
import "../styles/ui.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <Navbar />
      <div className="content">
        <div className="container">{children}</div>
      </div>
    </div>
  );
}
