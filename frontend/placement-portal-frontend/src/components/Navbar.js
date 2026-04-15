import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>Placement Portal</h2>

      <div>
        <Link to="/dashboard"><button>Dashboard</button></Link>
        <Link to="/applied-jobs"><button>Applications</button></Link>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#1e293b",
    color: "white",
    marginBottom: "20px"
  },
  logo: {
    fontWeight: "bold"
  }
};

export default Navbar;