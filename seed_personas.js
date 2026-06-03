const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const pg = require("pg");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");

// Charger .env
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
  
  const defaultPassword = "Password123!";
  const hashedPassword = await bcrypt.hash(defaultPassword, 10);
  
  // 1. Création / Upsert de Lucas (Jeune diplômé Tech - Plan Gratuit)
  const lucas = await prisma.user.upsert({
    where: { email: "lucas@cvgood.com" },
    update: {
      name: "Lucas (Tech Graduate)",
      password: hashedPassword
    },
    create: {
      email: "lucas@cvgood.com",
      name: "Lucas (Tech Graduate)",
      password: hashedPassword
    }
  });

  await prisma.subscription.upsert({
    where: { userId: lucas.id },
    update: {
      plan: "free",
      status: "active"
    },
    create: {
      userId: lucas.id,
      plan: "free",
      status: "active"
    }
  });

  // 2. Création / Upsert de Sophie (Cadre senior - Plan Basic, prête à upgrade)
  const sophie = await prisma.user.upsert({
    where: { email: "sophie@cvgood.com" },
    update: {
      name: "Sophie (Marketing Director)",
      password: hashedPassword
    },
    create: {
      email: "sophie@cvgood.com",
      name: "Sophie (Marketing Director)",
      password: hashedPassword
    }
  });

  await prisma.subscription.upsert({
    where: { userId: sophie.id },
    update: {
      plan: "basic",
      status: "active"
    },
    create: {
      userId: sophie.id,
      plan: "basic",
      status: "active"
    }
  });

  console.log("\n====================================================");
  console.log(" 🎉 PERSONAS ENREGISTRÉS AVEC SUCCÈS EN BASE DE DONNÉES !");
  console.log("====================================================\n");
  console.log("Vous pouvez maintenant vous connecter sur le site avec :");
  console.log("\n👤 PERSONA 1 : Lucas (Développeur Fullstack)");
  console.log(`   - Email : lucas@cvgood.com`);
  console.log(`   - Mot de passe : ${defaultPassword}`);
  console.log(`   - Plan de départ : Gratuit (Idéal pour tester l'upgrade !)`);
  
  console.log("\n👤 PERSONA 2 : Sophie (Directrice Marketing)");
  console.log(`   - Email : sophie@cvgood.com`);
  console.log(`   - Mot de passe : ${defaultPassword}`);
  console.log(`   - Plan de départ : Basic\n`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
