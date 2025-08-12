import { useContext, useEffect, useState } from "react";
import { Container, Paper, Typography, Button, AppBar, Toolbar, Box } from "@mui/material";
import { AuthContext } from "../context/authContext";
import API from "../services/api";

export default function Dashboard() {
  const { logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get("/auth/profile")
      .then((res) => setProfile(res.data.data))
      .catch(() => logout());
  }, []);

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Dashboard
          </Typography>
          <Button color="inherit" onClick={logout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ mt: 5, p: 4, textAlign: "center" }}>
          {profile ? (
            <>
              <Typography variant="h5" gutterBottom>
                Welcome, {profile.name}
              </Typography>
              <Typography variant="body1" gutterBottom>
                {profile.email}
              </Typography>
            </>
          ) : (
            <Typography>Loading profile...</Typography>
          )}
        </Paper>
      </Container>
    </>
  );
}
