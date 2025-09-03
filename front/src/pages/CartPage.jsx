import {
  Container,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import { Delete, Add, Remove } from "@mui/icons-material";
import { useCart } from "../contexts/CartContext";

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        سلة التسوق
      </Typography>

      {cartItems.length === 0 ? (
        <Typography variant="body1">السلة فارغة</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>الصورة</TableCell>
                  <TableCell>المنتج</TableCell>
                  <TableCell>السعر</TableCell>
                  <TableCell>الكمية</TableCell>
                  <TableCell>الإجمالي</TableCell>
                  <TableCell>حذف</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cartItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                        }}
                      />
                    </TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.price} ر.س</TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <IconButton
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          <Remove />
                        </IconButton>
                        {item.quantity}
                        <IconButton
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Add />
                        </IconButton>
                      </Box>
                    </TableCell>
                    <TableCell>{item.price * item.quantity} ر.س</TableCell>
                    <TableCell>
                      <IconButton onClick={() => removeFromCart(item.id)}>
                        <Delete color="error" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ mt: 3, textAlign: "left" }}>
            <Typography variant="h5">الإجمالي: {totalPrice} ر.س</Typography>
            <Button
              variant="contained"
              size="large"
              sx={{ mt: 2 }}
              onClick={() => alert("تمت العملية بنجاح!")}
            >
              اتمام الشراء
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
}

export default CartPage;
