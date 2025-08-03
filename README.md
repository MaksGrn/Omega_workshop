# Omega Workshop - System Zarządzania Warsztatem

Nowoczesna aplikacja webowa do zarządzania warsztatem samochodowym specjalizującym się w tuningu i modyfikacjach pojazdów terenowych.

## Funkcjonalności

### **System Rezerwacji**

- Kalendarz z dostępnymi terminami
- Rezerwacja usług online
- Zarządzanie harmonogramem pracy
- Automatyczne sprawdzanie dostępności

### **Katalog Usług**

- Modernizacja zawieszenia
- Tuning silnika
- Renowacja karoserii
- Instalacja wyposażenia off-road

### **Portfolio Realizacji**

- Galeria zrealizowanych projektów
- Szczegółowe opisy modyfikacji
- Zdjęcia przed i po
- Filmy z realizacji

### **Responsywny Design**

- Pełna responsywność
- Nowoczesny interfejs
- Intuicyjna nawigacja
- Optymalizacja mobilna

## Technologie

### **Frontend**

- **React 18** - Biblioteka UI
- **TypeScript** - Typowanie statyczne
- **Vite** - Bundler i dev server
- **Tailwind CSS** - Framework CSS
- **Lucide React** - Ikony

### **Backend**

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework webowy
- **MySQL2** - Sterownik bazy danych
- **CORS** - Obsługa cross-origin requests

### **Baza Danych**

- **MySQL/MariaDB** - Relacyjna baza danych
- **XAMPP** - Lokalne środowisko deweloperskie

## Wymagania Systemowe

- **Node.js** 18.0.0 lub nowszy
- **npm** 8.0.0 lub nowszy
- **XAMPP** (Apache + MySQL/MariaDB)
- **Przeglądarka** z obsługą ES6+

## Instalacja i Uruchomienie

### **1. Przygotowanie środowiska**

```bash
# Sklonuj repozytorium
git clone [URL_REPOZYTORIUM]
cd "Omega Workshop"
```

### **2. Instalacja zależności**

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### **3. Konfiguracja bazy danych**

1. **Uruchom XAMPP Control Panel** (jako Administrator)
2. **Start Apache** i **MySQL**
3. **Sprawdź port MySQL** w XAMPP (domyślnie 4306)
4. **Zaktualizuj konfigurację** w `backend/server.js` jeśli potrzeba:

```javascript
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "", // Twoje hasło MySQL
  database: "omega_workshop",
  port: 4306, // Twój port XAMPP
  insecureAuth: true,
  ssl: false,
};
```

### **4. Uruchomienie aplikacji**

**Terminal 1 - Backend:**

```bash
cd backend
node server.js
```

_Czekaj na: `✅ Baza danych Omega Workshop zainicjalizowana`_

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

_Czekaj na: `Local: http://localhost:5173/`_

### **5. Dostęp do aplikacji**

Otwórz przeglądarkę i przejdź do: **http://localhost:5173**

## Struktura Projektu

```
Omega Workshop/
├── frontend/                 # Aplikacja React
│   ├── src/
│   │   ├── components/      # Komponenty React
│   │   ├── contexts/        # Context API
│   │   ├── pages/          # Strony aplikacji
│   │   └── App.tsx         # Główny komponent
│   ├── public/             # Pliki statyczne
│   └── package.json        # Zależności frontend
├── backend/                # Serwer Express
│   ├── server.js          # Główny plik serwera
│   └── package.json       # Zależności backend
└── README.md              # Dokumentacja
```

## Konfiguracja

### **Porty**

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3001
- **MySQL:** localhost:4306 (XAMPP)

### **Baza Danych**

Aplikacja automatycznie tworzy bazę danych `omega_workshop` z tabelą `bookings` przy pierwszym uruchomieniu.

### **CORS**

Backend skonfigurowany do przyjmowania requestów z `http://localhost:5173`.

## API Endpoints

### **Rezerwacje**

- `GET /api/bookings` - Pobierz wszystkie rezerwacje
- `POST /api/bookings` - Dodaj nową rezerwację
- `DELETE /api/bookings/:id` - Usuń rezerwację

### **Przykład requestu:**

```javascript
POST /api/bookings
{
  "id": "unique-id",
  "date": "2024-07-25",
  "startTime": "08:00",
  "endTime": "16:00",
  "isBooked": true,
  "serviceId": "1",
  "serviceName": "Modernizacja zawieszenia",
  "clientName": "Jan Kowalski",
  "clientPhone": "+48 123 456 789",
  "clientEmail": "jan@example.com"
}
```

## Rozwiązywanie Problemów

### **Backend nie łączy się z bazą**

- Sprawdź czy XAMPP MySQL działa
- Zweryfikuj port w konfiguracji (4306 vs 3306)
- Sprawdź hasło użytkownika root

### **Frontend nie łączy się z backend**

- Sprawdź czy backend działa na porcie 3001
- Zweryfikuj konfigurację CORS
- Sprawdź konsole przeglądarki

### **Błędy 500**

- Sprawdź logi backendu w terminalu
- Zweryfikuj strukturę bazy danych
- Sprawdź uprawnienia MySQL

## Szybki Start (po restarcie komputera)

1. **XAMPP** → Start Apache + MySQL
2. **Terminal 1** → `cd backend` → `node server.js`
3. **Terminal 2** → `cd frontend` → `npm run dev`
4. **Przeglądarka** → `http://localhost:5173`

## Rozwój

### **Dodawanie nowych funkcji**

1. Frontend: Dodaj komponenty w `src/components/`
2. Backend: Rozszerz API w `server.js`
3. Baza: Dodaj tabele w funkcji `initDB()`

### **Stylowanie**

Projekt używa **Tailwind CSS**. Klasy dostępne globalnie.

### **Stan aplikacji**

Zarządzanie stanem przez **React Context** w `src/contexts/AppContext.tsx`.

---

## Wsparcie

W przypadku problemów:

1. Sprawdź sekcję "Rozwiązywanie Problemów"
2. Zweryfikuj logi w terminalach
3. Sprawdź konfigurację XAMPP

**Powodzenia! 🚀**
