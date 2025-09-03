const express = require("express");
const router = express.Router();
const db = require("../config/database");

// جلب جميع المستخدمين
router.get("/users", async (req, res) => {
  try {
    const query =
      "SELECT id, full_name, email, user_type, created_at FROM users";
    const [users] = await db.promise().execute(query);

    res.json({
      success: true,
      users: users,
    });
  } catch (error) {
    console.error("❌ خطأ في جلب المستخدمين:", error);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// حذف مستخدم
router.delete("/users/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    // التحقق من عدم حذف الأدمن نفسه
    const [user] = await db
      .promise()
      .execute("SELECT user_type FROM users WHERE id = ?", [userId]);

    if (user[0].user_type === "admin") {
      return res.status(400).json({
        success: false,
        message: "لا يمكن حذف حساب أدمن",
      });
    }

    await db.promise().execute("DELETE FROM users WHERE id = ?", [userId]);

    res.json({
      success: true,
      message: "تم حذف المستخدم بنجاح",
    });
  } catch (error) {
    console.error("❌ خطأ في حذف المستخدم:", error);
    res.status(500).json({
      success: false,
      message: "خطأ في الخادم",
    });
  }
});

// ================== عناوين الشحن ==================
router.get("/shipping/addresses", async (req, res) => {
  try {
    const [addresses] = await db
      .promise()
      .execute("SELECT * FROM shipping_addresses ORDER BY created_at DESC");
    res.json({ success: true, addresses });
  } catch (error) {
    console.error("❌ خطأ في جلب عناوين الشحن:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.post("/shipping/addresses", async (req, res) => {
  try {
    const { name, description, is_active } = req.body;
    const [result] = await db
      .promise()
      .execute(
        "INSERT INTO shipping_addresses (name, description, is_active) VALUES (?, ?, ?)",
        [name, description, is_active || true]
      );
    res.json({
      success: true,
      message: "تم إضافة العنوان بنجاح",
      id: result.insertId,
    });
  } catch (error) {
    console.error("❌ خطأ في إضافة العنوان:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.put("/shipping/addresses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, is_active } = req.body;
    await db
      .promise()
      .execute(
        "UPDATE shipping_addresses SET name = ?, description = ?, is_active = ? WHERE id = ?",
        [name, description, is_active, id]
      );
    res.json({ success: true, message: "تم تعديل العنوان بنجاح" });
  } catch (error) {
    console.error("❌ خطأ في تعديل العنوان:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.patch("/shipping/addresses/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;
    await db
      .promise()
      .execute("UPDATE shipping_addresses SET is_active = ? WHERE id = ?", [
        is_active,
        id,
      ]);
    res.json({ success: true, message: "تم تحديث حالة العنوان" });
  } catch (error) {
    console.error("❌ خطأ في تحديث حالة العنوان:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.delete("/shipping/addresses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db
      .promise()
      .execute("DELETE FROM shipping_addresses WHERE id = ?", [id]);
    res.json({ success: true, message: "تم حذف العنوان بنجاح" });
  } catch (error) {
    console.error("❌ خطأ في حذف العنوان:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// ================== طرق الدفع ==================
router.get("/shipping/payment-methods", async (req, res) => {
  try {
    const [methods] = await db
      .promise()
      .execute("SELECT * FROM payment_methods ORDER BY created_at DESC");
    res.json({ success: true, paymentMethods: methods });
  } catch (error) {
    console.error("❌ خطأ في جلب طرق الدفع:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.post("/shipping/payment-methods", async (req, res) => {
  try {
    const { name, description, is_active } = req.body;
    const [result] = await db
      .promise()
      .execute(
        "INSERT INTO payment_methods (name, description, is_active) VALUES (?, ?, ?)",
        [name, description, is_active || true]
      );
    res.json({
      success: true,
      message: "تم إضافة طريقة الدفع بنجاح",
      id: result.insertId,
    });
  } catch (error) {
    console.error("❌ خطأ في إضافة طريقة الدفع:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.put("/shipping/payment-methods/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, is_active } = req.body;
    await db
      .promise()
      .execute(
        "UPDATE payment_methods SET name = ?, description = ?, is_active = ? WHERE id = ?",
        [name, description, is_active, id]
      );
    res.json({ success: true, message: "تم تعديل طريقة الدفع بنجاح" });
  } catch (error) {
    console.error("❌ خطأ في تعديل طريقة الدفع:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.patch("/shipping/payment-methods/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;
    await db
      .promise()
      .execute("UPDATE payment_methods SET is_active = ? WHERE id = ?", [
        is_active,
        id,
      ]);
    res.json({ success: true, message: "تم تحديث حالة طريقة الدفع" });
  } catch (error) {
    console.error("❌ خطأ في تحديث حالة طريقة الدفع:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

router.delete("/shipping/payment-methods/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db
      .promise()
      .execute("DELETE FROM payment_methods WHERE id = ?", [id]);
    res.json({ success: true, message: "تم حذف طريقة الدفع بنجاح" });
  } catch (error) {
    console.error("❌ خطأ في حذف طريقة الدفع:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// جلب جميع المقالات
router.get("/news", async (req, res) => {
  try {
    const [articles] = await db.promise().execute(`
      SELECT * FROM news_articles ORDER BY created_at DESC
    `);
    res.json({ success: true, articles });
  } catch (error) {
    console.error("❌ خطأ في جلب المقالات:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// إنشاء مقال جديد
router.post("/news", async (req, res) => {
  try {
    const { title, content, category, is_published } = req.body;

    const [result] = await db.promise().execute(
      `INSERT INTO news_articles (title, content, category, is_published) 
       VALUES (?, ?, ?, ?)`,
      [title, content, category, is_published || false]
    );

    res.json({
      success: true,
      message: "تم إنشاء المقال بنجاح",
      articleId: result.insertId,
    });
  } catch (error) {
    console.error("❌ خطأ في إنشاء المقال:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// تعديل مقال
router.put("/news/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category, is_published } = req.body;

    await db.promise().execute(
      `UPDATE news_articles 
       SET title = ?, content = ?, category = ?, is_published = ?, updated_at = NOW()
       WHERE id = ?`,
      [title, content, category, is_published, id]
    );

    res.json({ success: true, message: "تم تعديل المقال بنجاح" });
  } catch (error) {
    console.error("❌ خطأ في تعديل المقال:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// تغيير حالة النشر
router.patch("/news/:id/publish", async (req, res) => {
  try {
    const { id } = req.params;
    const { is_published } = req.body;

    await db
      .promise()
      .execute(
        `UPDATE news_articles SET is_published = ?, updated_at = NOW() WHERE id = ?`,
        [is_published, id]
      );

    res.json({ success: true, message: "تم تحديث حالة النشر" });
  } catch (error) {
    console.error("❌ خطأ في تحديث النشر:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

// حذف مقال
router.delete("/news/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.promise().execute("DELETE FROM news_articles WHERE id = ?", [id]);
    res.json({ success: true, message: "تم حذف المقال بنجاح" });
  } catch (error) {
    console.error("❌ خطأ في حذف المقال:", error);
    res.status(500).json({ success: false, message: "خطأ في الخادم" });
  }
});

module.exports = router;
