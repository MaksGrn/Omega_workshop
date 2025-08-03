import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Konfiguracja bazy danych
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "", // Ustaw swoje hasło
  database: "omega_workshop",
  port: 4306, // Twój port XAMPP
  insecureAuth: true,
  ssl: false,
};

// Inicjalizacja bazy danych
async function initDB() {
  try {
    const connection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password,
      port: 4306, //  port XAMPP
      insecureAuth: true,
      ssl: false,
    });

    // Utwórz bazę danych jeśli nie istnieje
    await connection.execute(
      `CREATE DATABASE IF NOT EXISTS ${dbConfig.database}`
    );
    await connection.end();

    // Połącz się z bazą danych
    const db = await mysql.createConnection(dbConfig);

    // Utwórz tabele
    await db.execute(`
      CREATE TABLE IF NOT EXISTS bookings (
        id VARCHAR(50) PRIMARY KEY,
        date DATE NOT NULL,
        startTime TIME NOT NULL,
        endTime TIME NOT NULL,
        isBooked BOOLEAN DEFAULT TRUE,
        clientName VARCHAR(255),
        clientPhone VARCHAR(20),
        clientEmail VARCHAR(255),
        comments TEXT
      )
    `);

    await db.end();
    console.log("✅ Baza danych Omega Workshop zainicjalizowana");
  } catch (error) {
    console.error("❌ Błąd inicjalizacji bazy:", error);
  }
}

// API Routes

// Pobierz rezerwacje
app.get("/api/bookings", async (req, res) => {
  try {
    console.log("🔍 Próba pobrania rezerwacji...");
    const db = await mysql.createConnection(dbConfig);
    console.log("✅ Połączono z bazą danych");

    const [rows] = await db.execute(`
      SELECT * FROM bookings
      ORDER BY date, startTime
    `);
    console.log("✅ Pobrano rezerwacje:", rows.length);

    await db.end();
    res.json(rows);
  } catch (error) {
    console.error("❌ Błąd pobierania rezerwacji:", error);
    res.status(500).json({ error: error.message });
  }
});

// Dodaj rezerwację
app.post("/api/bookings", async (req, res) => {
  try {
    const {
      id,
      date,
      startTime,
      endTime,
      clientName,
      clientPhone,
      clientEmail,
      comments,
    } = req.body;

    const db = await mysql.createConnection(dbConfig);

    // Sprawdź czy termin jest wolny
    const [existing] = await db.execute(
      "SELECT * FROM bookings WHERE date = ? AND startTime = ? AND isBooked = true",
      [date, startTime]
    );

    if (existing.length > 0) {
      await db.end();
      return res.status(400).json({ error: "Termin jest już zajęty" });
    }

    // Dodaj rezerwację
    await db.execute(
      `
      INSERT INTO bookings (id, date, startTime, endTime, clientName, clientPhone, clientEmail, comments, isBooked)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, true)
    `,
      [
        id,
        date,
        startTime,
        endTime,
        clientName,
        clientPhone,
        clientEmail,
        comments,
      ]
    );

    await db.end();
    res.json({ success: true, message: "Rezerwacja została dodana" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Anuluj rezerwację
app.delete("/api/bookings/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = await mysql.createConnection(dbConfig);

    await db.execute("UPDATE bookings SET isBooked = false WHERE id = ?", [id]);

    await db.end();
    res.json({ success: true, message: "Rezerwacja została anulowana" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start serwera
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Omega Workshop API działa na porcie ${PORT}`);
  });
});
