const express = require("express");
const router = express.Router();
const db = require("../config/database");

// إنشاء رقم طلب فريد
const generateOrderNumber = () => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substr(2, 4).toUpperCase();
  return `ORD-${timestamp}-${random}`;
};

// إنشاء طلب جديد
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      customerName,
      totalAmount,
      shippingAddress,
      paymentMethod,
    } = req.body;

    console.log("📦 بيانات الطلب:", req.body);

    // التحقق من البيانات
    if (
      !userId ||
      !customerName ||
      !totalAmount ||
      !shippingAddress ||
      !paymentMethod
    ) {
      return res.status(400).json({
        success: false,
        message: "جميع الحقول مطلوبة",
      });
    }

    // إنشاء رقم الطلب
    const orderNumber = generateOrderNumber();

    // إدخال الطلب في قاعدة البيانات
    const [result] = await db.promise().execute(
      `INSERT INTO orders (order_number, user_id, customer_name, total_amount, shipping_address, payment_method) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        userId,
        customerName,
        totalAmount,
        shippingAddress,
        paymentMethod,
      ]
    );

    res.json({
      success: true,
      message: "تم إنشاء الطلب بنجاح",
      order: {
        id: result.insertId,
        order_number: orderNumber,
        customer_name: customerName,
        total_amount: totalAmount,
        shipping_address: shippingAddress,
        payment_method: paymentMethod,
        created_at: new Date(),
      },
    });
  } catch (error) {
    console.error("❌ خطأ في إنشاء الطلب:", error);
    res.status(500).json({
      success: false,
      message: "خطأ في إنشاء الطلب",
    });
  }
});

// جلب جميع الطلبات
router.get("/", async (req, res) => {
  try {
    const [orders] = await db.promise().execute(`
      SELECT 
        id,
        order_number,
        customer_name,
        shipping_address,
        payment_method,
        total_amount,
        status,
        created_at
      FROM orders 
      ORDER BY created_at DESC
    `);

    res.json({
      success: true,
      orders: orders,
    });
  } catch (error) {
    console.error("❌ خطأ في جلب الطلبات:", error);
    res.status(500).json({
      success: false,
      message: "خطأ في جلب الطلبات",
    });
  }
});

// جلب طلبات مستخدم معين
router.get("/user/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const [orders] = await db.promise().execute(
      `
      SELECT 
        id,
        order_number,
        customer_name,
        shipping_address,
        payment_method,
        total_amount,
        status,
        created_at
      FROM orders 
      WHERE user_id = ?
      ORDER BY created_at DESC
    `,
      [userId]
    );

    res.json({
      success: true,
      orders: orders,
    });
  } catch (error) {
    console.error("❌ خطأ في جلب طلبات المستخدم:", error);
    res.status(500).json({
      success: false,
      message: "خطأ في جلب الطلبات",
    });
  }
});

// جلب تفاصيل طلب معين
router.get("/:orderId", async (req, res) => {
  try {
    const orderId = req.params.orderId;

    const [orders] = await db.promise().execute(
      `
      SELECT 
        id,
        order_number,
        customer_name,
        shipping_address,
        payment_method,
        total_amount,
        status,
        created_at
      FROM orders 
      WHERE id = ?
    `,
      [orderId]
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "الطلب غير موجود",
      });
    }

    res.json({
      success: true,
      order: orders[0],
    });
  } catch (error) {
    console.error("❌ خطأ في جلب تفاصيل الطلب:", error);
    res.status(500).json({
      success: false,
      message: "خطأ في جلب تفاصيل الطلب",
    });
  }
});

// تحديث حالة الطلب
router.patch("/:orderId/status", async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const { status } = req.body;

    await db
      .promise()
      .execute("UPDATE orders SET status = ? WHERE id = ?", [status, orderId]);

    res.json({
      success: true,
      message: "تم تحديث حالة الطلب",
    });
  } catch (error) {
    console.error("❌ خطأ في تحديث حالة الطلب:", error);
    res.status(500).json({
      success: false,
      message: "خطأ في تحديث حالة الطلب",
    });
  }
});

module.exports = router;
