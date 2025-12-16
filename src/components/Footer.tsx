export default function Footer() {
  return (
    <div className="footer py-4 d-flex flex-lg-column" id="kt_footer">
      <div className="container-fluid d-flex flex-column flex-md-row flex-stack">
        <div className="text-dark order-2 order-md-1">
          <span className="text-muted fw-semibold me-2">2024&copy;</span>
          <a href="#" target="_blank" className="text-gray-800 text-hover-primary">
            NZStudio
          </a>
        </div>
        <ul className="menu menu-gray-600 menu-hover-primary fw-semibold order-1">
          <li className="menu-item">
            <a href="https://elnozom.com" target="_blank" className="menu-link px-2">
              About
            </a>
          </li>
          <li className="menu-item">
            <a href="https://elnozom.com" target="_blank" className="menu-link px-2">
              Support
            </a>
          </li>
          <li className="menu-item">
            <a href="https://elnozom.com" target="_blank" className="menu-link px-2">
              Purchase
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
