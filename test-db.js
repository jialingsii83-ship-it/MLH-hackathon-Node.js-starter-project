// 载入 .env 配置
require('dotenv').config();

const { MongoClient } = require('mongodb');

// 使用 legacy connection string
const uri = process.env.MONGO_URI;

// 创建 MongoClient
const client = new MongoClient(uri);

async function run() {
  try {
    // 连接数据库
     await client.connect();
    console.log("MongoDB connected successfully!");

    // 测试连接
    await client.db("admin").command({ ping: 1 });
    console.log("✅ Pinged your deployment. You successfully connected to MongoDB!");
  } catch (err) {
    console.error("❌ Connection failed:", err);
  } finally {
    // 关闭客户端
    await client.close();
  }
}

run();