import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ title, children }) {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar title={title} />

        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;