import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.navContainer}>
      {/* Left Side: Logo and Navigation */}
      <div style={styles.leftSection}>
        <div style={styles.logo}>TaskFlow</div>
        <div style={styles.navLinks}>
           <button style={styles.navBtnActive}>Dashboard</button>
           <button style={styles.navBtn}>My Tasks</button>
           <button style={styles.navBtn}>Settings</button>
        </div>
      </div>

      {/* Right Side: Search & User Actions */}
      <div style={styles.rightSection}>
        <div style={styles.searchWrapper}>
             <span style={styles.searchIcon}>🔍</span>
             <input 
              type="text" 
              placeholder="Search..." 
              style={styles.searchInput} 
            />
        </div>
        
        <div style={styles.profileSection}>
            <button style={styles.iconBtn}>🔔</button>
            <div style={styles.profileCircle}>NM</div>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navContainer: {
    height: "80px",
    width: "100%", // Ensure full width
    boxSizing: "border-box", // Critical fix: Prevents padding from causing overflow
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px", // Reduced padding slightly to prevent crowding
    boxShadow: "0px 2px 20px rgba(0,0,0,0.03)", 
    zIndex: 10, 
  },
  leftSection: {
    display: "flex",
    alignItems: "center",
    gap: "30px", // Reduced gap to save space
  },
  logo: {
    color: "#2B3674", 
    fontWeight: "800",
    fontSize: "26px",
    fontFamily: "'Segoe UI', sans-serif",
    cursor: "pointer",
    letterSpacing: "-0.5px"
  },
  navLinks: {
    display: "flex",
    gap: "20px"
  },
  navBtn: {
    backgroundColor: "transparent",
    border: "none",
    color: "#A3AED0", 
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    padding: "10px",
    transition: "color 0.2s"
  },
  navBtnActive: {
    backgroundColor: "transparent",
    border: "none",
    color: "#2B3674", 
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    padding: "10px",
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  searchWrapper: {
    backgroundColor: "#F4F7FE", 
    borderRadius: "30px", 
    padding: "12px 20px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "250px"
  },
  searchIcon: {
    fontSize: "14px",
    opacity: 0.5
  },
  searchInput: {
    border: "none",
    backgroundColor: "transparent",
    outline: "none",
    fontSize: "14px",
    color: "#2B3674",
    width: "100%",
    fontWeight: "500"
  },
  profileSection: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  iconBtn: {
    border: "none",
    background: "transparent",
    fontSize: "20px",
    cursor: "pointer",
    opacity: 0.5,
    padding: "5px"
  },
  profileCircle: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    backgroundColor: "#4318FF", 
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0px 5px 15px rgba(67, 24, 255, 0.2)" 
  }
};

export default Navbar;