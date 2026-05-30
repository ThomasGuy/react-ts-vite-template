import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  IconButton,
} from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { DarkMode as DarkModeIcon, LightMode as LightModeIcon } from '@mui/icons-material';
// import LightModeIcon from '@mui/icons-material/LightMode';

// Temporary Mock Data for Buriram Properties (You will replace this with Sanity later)
interface Villa {
  id: string;
  title: string;
  location: string;
  pricePerNight: number;
  image: string;
  tag: string;
}

const MOCK_VILLAS: Villa[] = [
  {
    id: '1',
    title: 'Luxury 3-Bed Villa with Private Pool',
    location: 'Near Buriram United Stadium',
    pricePerNight: 3500,
    image: 'https://unsplash.com',
    tag: 'Popular',
  },
  {
    id: '2',
    title: 'Modern Cozy Garden Bungalow',
    location: 'Chaniang, Buriram',
    pricePerNight: 1800,
    image: 'https://unsplash.com',
    tag: 'Great Value',
  },
  {
    id: '3',
    title: 'Spacious Family Holiday Home',
    location: 'Khao Kradong Area',
    pricePerNight: 4200,
    image: 'https://unsplash.com',
    tag: 'New',
  },
];

export default function App() {
  const [villas] = useState<Villa[]>(MOCK_VILLAS);
  const { mode, setMode } = useColorScheme();

  // 2. The v9 Hydration Guard: Prevents sudden style shifting on hard page reloads
  if (!mode) {
    return null;
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      {/* 1. Header Navigation */}
      <AppBar position="static" sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            BuriramVillas.com
          </Typography>

          {/* 3. The Switch Button */}
          <IconButton
            color="inherit"
            onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
            aria-label="Toggle application theme color mode"
          >
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          <Button color="inherit">Villas</Button>
          <Button color="inherit">Contact</Button>
        </Toolbar>
      </AppBar>

      {/* 2. Simple Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: 8,
          textAlign: 'center',
          mb: 6,
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Find Your Perfect Stay in Buriram
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 4 }}>
            Explore premium villas, holiday rentals, and homes across Isaan.
          </Typography>
          <Button variant="contained" color="warning" size="large" sx={{ fontWeight: 'bold' }}>
            Browse Properties
          </Button>
        </Container>
      </Box>

      {/* 3. Properties Grid */}
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          sx={{ fontWeight: 'bold', mb: 4, color: 'text.secondary' }}
        >
          Available Rentals
        </Typography>

        <Grid container spacing={4}>
          {villas.map((villa) => (
            <Grid key={villa.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 2,
                  boxShadow: 3,
                }}
              >
                {/* Property Image */}
                <CardMedia component="img" height="200" image={villa.image} alt={villa.title} />

                {/* Content Box */}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 1,
                    }}
                  >
                    <Chip
                      label={villa.tag}
                      color="primary"
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                    <Typography variant="subtitle2" color="text.secondary">
                      {villa.location}
                    </Typography>
                  </Box>
                  <Typography
                    variant="h6"
                    component="h3"
                    gutterBottom
                    sx={{ fontWeight: 'bold', lineHeight: 1.2 }}
                  >
                    {villa.title}
                  </Typography>
                  <Typography variant="h6" color="success.main" sx={{ fontWeight: 'bold', mt: 2 }}>
                    ฿{villa.pricePerNight.toLocaleString()}{' '}
                    <Typography variant="caption" color="text.secondary">
                      / night
                    </Typography>
                  </Typography>
                </CardContent>

                {/* Actions Button */}
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button variant="outlined" fullWidth color="primary" sx={{ fontWeight: 'bold' }}>
                    View Details
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
