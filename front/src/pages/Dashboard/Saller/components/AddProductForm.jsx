import { TextField, Grid, Button, InputLabel } from "@mui/material";
import { useState } from "react";

export default function AddProductForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      id: Date.now(),
      ...formData,
      price: Number(formData.price),
    });
    setFormData({
      name: "",
      price: "",
      category: "",
      description: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            label="اسم المنتج"
            fullWidth
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            label="السعر"
            type="number"
            fullWidth
            required
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
          />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" fullWidth>
            حفظ المنتج
          </Button>
        </Grid>
      </Grid>
    </form>
  );
}
