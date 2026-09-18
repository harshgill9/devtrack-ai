import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

export default function MainLayout({ children, user, onUserUpdated }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar user={user} onUserUpdated={onUserUpdated} />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}