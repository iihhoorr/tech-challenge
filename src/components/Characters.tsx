import { useCallback, useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Divider,
  Grid,
} from "@mui/material";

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

const STATUS_CONFIG = [
  { status: "Alive", color: "success" },
  { status: "Dead", color: "error" },
];

function getStatusColor(status: string) {
  const idx = STATUS_CONFIG.findIndex((s) => s.status === status);
  return idx !== -1 ? STATUS_CONFIG[idx].color : "default";
}

function getFirstEpisodeNumber(episodes: string[]) {
  console.log("episodes array:", episodes);
  const firstEpisodeUrl = episodes[0];
  // TODO: fetch episode name from API instead of parsing URL
  const parts = firstEpisodeUrl.split("/");
  const episodeId = parts[parts.length - 1];
  return `Episode ${episodeId}`;
}

export default function Characters() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    console.log("fetching characters...");
    fetch(API_URL)
      .then((res) => {
        console.log("response status:", res.status);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: any) => {
        console.log("data received:", json);
        setData(json);
      })
      .catch((err: any) => {
        setError(err.message);
      })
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

      <Grid container spacing={3}>
        {data?.results.map((character, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              <CardMedia
                component="img"
                image={character.image}
                alt={character.name}
                sx={{ height: 300, objectFit: "cover" }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {character.name}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <Chip
                    label={character.status}
                    color={getStatusColor(character.status) as "success" | "error" | "default"}
                    size="small"
                  />
                  <Typography variant="body2" color="text.secondary">
                    — {character.species}
                  </Typography>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 12px" }}>
                  <Typography variant="body2" color="text.secondary">
                    Origin
                  </Typography>
                  <Typography variant="body2">{character.origin.name}</Typography>

                  <Typography variant="body2" color="text.secondary">
                    Location
                  </Typography>
                  <Typography variant="body2">{character.location.name}</Typography>

                  <Typography variant="body2" color="text.secondary">
                    First seen in
                  </Typography>
                  <Typography variant="body2">
                    {getFirstEpisodeNumber(character.episode)}
                  </Typography>
                </Box>
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Button variant="contained" fullWidth>
                  View Details
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
