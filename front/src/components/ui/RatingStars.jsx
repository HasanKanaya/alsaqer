// src/components/ui/RatingStars.jsx
import { Box, Typography } from "@mui/material";
import { Star, StarBorder, StarHalf } from "@mui/icons-material";

export default function RatingStars({ rating, reviewsCount }) {
  return (
    <Box display="flex" alignItems="center">
      {[1, 2, 3, 4, 5].map((star) =>
        rating >= star ? (
          <Star key={star} color="warning" />
        ) : rating >= star - 0.5 ? (
          <StarHalf key={star} color="warning" />
        ) : (
          <StarBorder key={star} color="warning" />
        )
      )}
      <Typography variant="body2" sx={{ ml: 1 }}>
        ({reviewsCount} تقييم)
      </Typography>
    </Box>
  );
}
