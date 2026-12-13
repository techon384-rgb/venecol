// login.js - Login Telegram por consola
const { TelegramClient } = require("telegram");
const { StringSession } = require("telegram/sessions");
const input = require("input");
const fs = require("fs");

const API_ID = 31297723;
const API_HASH = "0cca566a7251ebeb562d17bc9bfe98bd";
const SESSION_FILE = "./session.txt";

(async () => {
  const saved = fs.existsSync(SESSION_FILE)
    ? fs.readFileSync(SESSION_FILE, "utf8").trim()
    : "";

  const client = new TelegramClient(
    new StringSession(saved),
    API_ID,
    API_HASH,
    { connectionRetries: 5 }
  );

  console.log("\n=== Login Telegram ===\n");

  await client.start({
    phoneNumber: async () => await input.text("📞 Número (+57...): "),
    password: async () => await input.text("🔒 Contraseña 2FA (si tienes): "),
    phoneCode: async () => await input.text("🔢 Código de Telegram: "),
    onError: (err) => console.log("❌", err.message),
  });

  console.log("\n✅ Login exitoso\n");

  const session = client.session.save();
  fs.writeFileSync(SESSION_FILE, session);

  console.log("══════════════════════════════════");
  console.log("Hash / session string:");
  console.log("\x1b[33m" + session + "\x1b[0m");
  console.log("══════════════════════════════════\n");

  await client.disconnect();
  process.exit(0);
})();
