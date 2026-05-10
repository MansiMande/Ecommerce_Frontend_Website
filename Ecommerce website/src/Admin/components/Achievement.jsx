import React from 'react'
import { Button, Card, CardContent, styled, Typography, Box } from '@mui/material';
import TagFacesIcon from '@mui/icons-material/TagFaces';

const TriangleImg = styled("img")({
    right: 0,
    bottom: 0,
    height: 170,
    position: "absolute",
    opacity: 0.15
});

const TrophyImg = styled("img")({
    right: 36,
    bottom: 20,
    height: 98,
    position: 'absolute'
});

const Achievement = () => {
    return (
        <Card
            sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
                color: "#fff",
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                transition: "0.3s",
                "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 12px 28px rgba(0,0,0,0.25)"
                }
            }}
        >
            <CardContent sx={{ p: 3 }}>
                
                {/* Title */}
                <Typography
                    variant='h6'
                    sx={{ letterSpacing: ".5px", fontWeight: 600 }}
                >
                    Shop with Shopora
                </Typography>

                {/* Subtitle */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        mt: 1,
                        mb: 2
                    }}
                >
                    <Typography variant="body1">
                        Congratulations
                    </Typography>
                    <TagFacesIcon sx={{ ml: 1 }} />
                </Box>

                {/* Number */}
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: "bold",
                        mb: 2
                    }}
                >
                    25.8k
                </Typography>

                {/* Button */}
                <Button
                    size='small'
                    variant='contained'
                    sx={{
                        backgroundColor: "#fff",
                        color: "#1976d2",
                        fontWeight: 600,
                        "&:hover": {
                            backgroundColor: "#f5f5f5"
                        }
                    }}
                >
                    View Sales
                </Button>

                <TriangleImg src='' />
            </CardContent>
        </Card>
    )
}

export default Achievement