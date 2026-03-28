import { NavLink, Outlet } from "react-router-dom";
import Footer from "./Footer";
import styles from "./Layout.module.css";

export default function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink to="/dashboard" className={styles.logo}>
            Cohesz
          </NavLink>
          <nav className={styles.nav}>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/share"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Share
            </NavLink>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Settings
            </NavLink>
            <NavLink
              to="/connect"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Connect
            </NavLink>
            <NavLink
              to="/privacy"
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              Privacy
            </NavLink>
          </nav>
        </div>
      </header>

      <div className={styles.demoBanner}>
        Demo mode — viewing as Alex
      </div>

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
