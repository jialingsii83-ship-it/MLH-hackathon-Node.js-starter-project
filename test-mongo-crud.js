

require('dotenv').config();
const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI;

// 创建 MongoClient，增加 useUnifiedTopology
const client = new MongoClient(uri, { useUnifiedTopology: true });

async function run() {
  try {
    await client.connect();
    console.log("MongoDB connected successfully!");

    const db = client.db("testDB"); // 选一个测试数据库
    const collection = db.collection("testCollection");

    // 1️⃣ 插入一条文档
    const insertResult = await collection.insertOne({ name: "JiaLing", date: new Date() });
    console.log("Insert Result:", insertResult.insertedId);

    // 2️⃣ 查询刚才插入的文档
    const findResult = await collection.findOne({ name: "JiaLing" });
    console.log("Find Result:", findResult);

    // 3️⃣ 更新文档
    const updateResult = await collection.updateOne(
      { name: "JiaLing" },
      { $set: { status: "tested" } }
    );
    console.log("Update Result:", updateResult.modifiedCount);

    // 4️⃣ 删除文档
    const deleteResult = await collection.deleteOne({ name: "JiaLing" });
    console.log("Delete Result:", deleteResult.deletedCount);

    console.log("✅ CRUD test completed successfully!");

  } catch (err) {
    console.error("❌ CRUD test failed:", err);
  } finally {
    await client.close();
  }
}

run();