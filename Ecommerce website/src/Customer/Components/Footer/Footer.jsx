import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const Footer = () => {
  return (
    <Box sx={{ bgcolor: "#0f172a", color: "white", mt: 8 }}>

      {/* ================= TOP FOOTER ================= */}
      <Grid
        container
        spacing={3}
        sx={{
          maxWidth: "1200px",
          margin: "auto",
          py: 4,              // ✅ reduced height
          px: { xs: 3, md: 6 },
        }}
      >
        {/* Company */}
        <Grid item xs={6} md={3}>
          <Typography sx={titleStyle}>Company</Typography>
          {["About", "Blog", "Press", "Jobs"].map((item) => (
            <Typography key={item} sx={linkStyle}>
              {item}
            </Typography>
          ))}
        </Grid>

        {/* Solutions */}
        <Grid item xs={6} md={3}>
          <Typography sx={titleStyle}>Solutions</Typography>
          {["Marketing", "Analytics", "Commerce", "Insights"].map((item) => (
            <Typography key={item} sx={linkStyle}>
              {item}
            </Typography>
          ))}
        </Grid>

        {/* Support */}
        <Grid item xs={6} md={3}>
          <Typography sx={titleStyle}>Support</Typography>
          {["Pricing", "Documentation", "Guides", "API Status"].map(
            (item) => (
              <Typography key={item} sx={linkStyle}>
                {item}
              </Typography>
            )
          )}
        </Grid>

        {/* Legal */}
        <Grid item xs={6} md={3}>
          <Typography sx={titleStyle}>Legal</Typography>
          {["Privacy Policy", "Terms", "Cookies", "Licenses"].map(
            (item) => (
              <Typography key={item} sx={linkStyle}>
                {item}
              </Typography>
            )
          )}
        </Grid>
      </Grid>

      {/* ================= BOTTOM ================= */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          textAlign: "center",
          py: 1.5,   // ✅ smaller height
          fontSize: "12px",
          color: "rgba(255,255,255,0.6)",
        }}
      >
        © {new Date().getFullYear()} Shopora. All rights reserved.
      </Box>
    </Box>
  );
};

/* -------- Compact Title -------- */
const titleStyle = {
  fontSize: "13px",
  fontWeight: 600,
  mb: 1.5,        // ✅ reduced spacing
};

/* -------- Compact Links -------- */
const linkStyle = {
  fontSize: "12px",
  color: "rgba(255,255,255,0.7)",
  mb: 0.8,        // ✅ tighter spacing
  cursor: "pointer",
  transition: "0.2s",
  "&:hover": {
    color: "white",
  },
};

export default Footer;