import Navbar from "../Navbar";

function PublicLayout({ children }) {
  return (
    <>
      {/* Top Navigation */}
      <Navbar />

      {/* Page Content */}
      <div className="container py-4">
        {children}
      </div>

      {/* Footer */}
      <footer className="text-center py-4 mt-5 border-top">
        <p className="text-muted mb-0">
          © {new Date().getFullYear()} Company Portfolio. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default PublicLayout;