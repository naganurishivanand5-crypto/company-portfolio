function Topbar() {
  return (
    <div className="admin-topbar d-flex justify-content-between align-items-center p-3 bg-dark text-white">
      <h5 className="m-0">Admin Dashboard</h5>

      <button className="btn btn-danger btn-sm">
        Logout
      </button>
    </div>
  );
}

export default Topbar;