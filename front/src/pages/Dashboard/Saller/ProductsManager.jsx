import { useState } from "react";
import { Button, Grid, Paper, Typography } from "@mui/material";
import AddProductForm from "./components/AddProductForm";
import ProductTable from "./components/ProductTable";

export default function ProductsManager() {
  const [showForm, setShowForm] = useState(false);
  const [products, setProducts] = useState([]);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h5">إدارة المنتجات</Typography>
        <Button variant="contained" onClick={() => setShowForm(!showForm)}>
          {showForm ? "إلغاء" : "إضافة منتج جديد"}
        </Button>
      </Box>

      {showForm && (
        <Paper sx={{ p: 3, mb: 3 }}>
          <AddProductForm
            onAdd={(newProduct) => {
              setProducts([...products, newProduct]);
              setShowForm(false);
            }}
          />
        </Paper>
      )}

      <ProductTable
        products={products}
        onDelete={(id) => setProducts(products.filter((p) => p.id !== id))}
      />
    </Box>
  );
}
