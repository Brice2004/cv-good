const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const pg = require("pg");
const fs = require("fs");
const path = require("path");

// Charger .env manuellement
const envPath = path.resolve(__dirname, "./.env");
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, "utf-8");
  envConfig.split("\n").forEach((line) => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || "";
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      }
      process.env[key] = value;
    }
  });
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Connexion à la base de données PostgreSQL...");
  const users = await prisma.user.findMany({
    select: {
      name: true,
      email: true,
      image: true,
      subscription: {
        select: {
          plan: true,
          status: true
        }
      }
    }
  });
  
  if (users.length === 0) {
    console.log("\nAucun utilisateur n'est encore enregistré en base de données.");
  } else {
    console.log("\nUtilisateurs trouvés en base de données :");
    console.log(JSON.stringify(users, null, 2));
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
