import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Paper,
} from "@mui/material";
import JsonTree from "./JsonTree";

const API_URL = "https://rickandmortyapi.com/api/character";

interface CharacterOrigin {
  name: string;
  url: string;
}

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: CharacterOrigin;
  location: CharacterOrigin;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

interface ApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

export default function Characters() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: ApiResponse) => setData(json))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box mt={4} mx={2}>
        <Alert severity="error">Failed to fetch characters: {error}</Alert>
      </Box>
    );
  }

  return (
    <Box mx={2} my={4}>
      <Typography variant="h4" gutterBottom>
        Rick and Morty Characters
      </Typography>
      <Paper
        variant="outlined"
        sx={{
          p: 2,
          maxHeight: "80vh",
          overflow: "auto",
          backgroundColor: "#1a1a2e",
          color: "#e0e0e0",
        }}
      >
        <JsonTree data={data} defaultExpanded={false} />
      </Paper>
    </Box>
  );
}
