import { AdminDevMediaEditor } from "@/components/AdminDevMediaEditor";
import { isDevEditorEnabled } from "@/lib/devEditor";

export default function AdminDevPage() {
  if (!isDevEditorEnabled) {
    return (
      <main className="admin-dev disabled">
        <div className="container compact">
          <p className="eyebrow">Development tool</p>
          <h1>Media editor disabled</h1>
          <p>This route is intentionally inert outside development builds.</p>
        </div>
      </main>
    );
  }

  return <AdminDevMediaEditor />;
}
