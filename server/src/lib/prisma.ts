import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";
import { prismaQueryInsights } from "@prisma/sqlcommenter-query-insights";

const connectionString = `${process.env.DATABASE_URL}`;
console.log('connectionString', connectionString)
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter, log: ["query", "info", "warn", "error"], comments: [prismaQueryInsights()], });

prisma.$on("query", (e) => {
  console.log("Query: " + e.query);
  console.log("Params: " + e.params);
  console.log("Duration: " + e.duration + "ms");
});

async function checkDB() {
  try {
    await prisma.$connect();
    console.log("✅ DB Connected Successfully");
  } catch (err) {
    console.error("❌ DB Connection Failed", err);
  }
}

checkDB();

export { prisma };