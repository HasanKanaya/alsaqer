import {
  Card,
  CardActionArea,
  CardMedia,
  Typography,
  Box,
  useTheme,
} from "@mui/material";
import PropTypes from "prop-types";

import { Link } from "react-router-dom";

/**
 * مكون بطاقة الفئة - يعرض فئة المنتجات بشكل جذاب
 *
 * @param {Object} props - خصائص المكون
 * @param {string} props.image - مسار صورة الفئة
 * @param {string} props.title - عنوان الفئة
 * @param {function} props.onClick - دالة عند النقر
 */
const CategoryCard = ({ id, image, title, onClick }) => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: theme.shadows[3],
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: theme.shadows[6],
        },
      }}
    >
      {/* منطقة النقر */}
      <CardActionArea onClick={onClick}>
        {/* صورة الفئة */}
        <CardMedia
          component="img"
          height="200"
          image={image}
          alt={title}
          sx={{
            objectFit: "cover",
            height: { xs: 150, md: 200 },
            filter: "brightness(0.85)",
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
        />

        {/* طبقة تدرج لوني للتحسين البصري */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "40%",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
          }}
        />

        {/* معلومات الفئة */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            p: 2,
            color: "white",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            {title}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  );
};

// التحقق من أنواع الخصائص
CategoryCard.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  onClick: PropTypes.func,
};

export default CategoryCard;
