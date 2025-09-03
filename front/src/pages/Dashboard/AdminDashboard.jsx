import React, { useState } from "react";
import { Box, Tabs, Tab, Container, Typography } from "@mui/material";
import UserManagement from "../UserManagement";
import ShippingManagement from "../ShippingManagement";
import NewsManagement from "../NewsManagement";
import AdminOrders from "../AdminOrders"; // استيراد مكون إدارة الطلبات

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`admin-tabpanel-${index}`}
      aria-labelledby={`admin-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export default function AdminDashboard() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4, direction: "rtl" }}>
      <Typography
        variant="h3"
        sx={{ mb: 3, fontWeight: "bold", color: "primary.main" }}
      >
        لوحة تحكم الأدمن
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="إدارة الطلبات" /> {/* أضف هذا التبويب أولاً */}
          <Tab label="إدارة المستخدمين" />
          <Tab label="إدارة الشحن" />
          <Tab label="إدارة النشرة الإخبارية" />
        </Tabs>
      </Box>

      {/* تبويب إدارة الطلبات */}
      <TabPanel value={tabValue} index={0}>
        <AdminOrders />
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <UserManagement />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <ShippingManagement />
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <NewsManagement />
      </TabPanel>
    </Container>
  );
}
