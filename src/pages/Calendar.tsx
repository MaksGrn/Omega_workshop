import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarIcon, Clock, User, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { BookingSlot } from "@/contexts/AppContext";

const Calendar = () => {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [bookings, setBookings] = useState<BookingSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    startTime: "",
    comments: "",
  });

  // Pobierz dane z API
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/bookings");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Sprawdź czy data jest tablicą
      if (Array.isArray(data)) {
        setBookings(data);
      } else {
        console.error("API nie zwróciło tablicy:", data);
        setBookings([]); // Ustaw pustą tablicę jako fallback
        toast({
          title: "Błąd",
          description: "Nieprawidłowa odpowiedź z serwera",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Błąd pobierania rezerwacji:", error);
      setBookings([]); // Ustaw pustą tablicę jako fallback
      toast({
        title: "Błąd",
        description: "Nie udało się pobrać listy rezerwacji",
        variant: "destructive",
      });
    }
  };

  const availableSlots = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
  ];

  const bookedSlots = Array.isArray(bookings)
    ? bookings
        .filter((booking) => booking.date === selectedDate && booking.isBooked)
        .map((booking) => booking.startTime)
    : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.clientName || !formData.clientPhone || !formData.startTime) {
      toast({
        title: "Błąd",
        description: "Proszę wypełnić wszystkie wymagane pola",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    // Domyślnie wizyta trwa 1 godzinę
    const startHour = parseInt(formData.startTime.split(":")[0]);
    const endTime = `${String(startHour + 1).padStart(2, "0")}:00`;

    const newBooking = {
      id: Date.now().toString(),
      date: selectedDate,
      startTime: formData.startTime,
      endTime: endTime,
      clientName: formData.clientName,
      clientPhone: formData.clientPhone,
      clientEmail: formData.clientEmail,
      comments: formData.comments,
    };

    try {
      const response = await fetch("http://localhost:3001/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBooking),
      });

      if (response.ok) {
        toast({
          title: "Rezerwacja potwierdzona!",
          description: `Wizyta została zarezerwowana na ${selectedDate} o ${formData.startTime}`,
        });

        // Odśwież listę rezerwacji
        await fetchBookings();

        // Reset formularza
        setFormData({
          clientName: "",
          clientPhone: "",
          clientEmail: "",
          startTime: "",
          comments: "",
        });
      } else {
        const error = await response.json();
        toast({
          title: "Błąd",
          description: error.error || "Nie udało się dodać rezerwacji",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Błąd podczas dodawania rezerwacji:", error);
      toast({
        title: "Błąd",
        description: "Nie udało się połączyć z serwerem",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Kalendarz Rezerwacji
          </h1>
          <p className="text-xl text-muted-foreground">
            Sprawdź dostępne terminy i umów wizytę w naszym warsztacie
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Kalendarz i wolne sloty  */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <CalendarIcon className="mr-2" />
              Wybierz termin
            </h2>

            <div className="mb-6">
              <Label htmlFor="date">Data</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="mt-2"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Clock className="mr-2" />
                Dostępne godziny
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {availableSlots.map((slot) => (
                  <Button
                    key={slot}
                    variant={
                      formData.startTime === slot ? "default" : "outline"
                    }
                    disabled={bookedSlots.includes(slot)}
                    onClick={() => handleInputChange("startTime", slot)}
                    className="text-sm"
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>

            {/* Aktualny booking */}
            <div className="mt-8">
              {Array.isArray(bookings) &&
                bookings
                  .filter(
                    (booking) =>
                      booking.date === selectedDate && booking.isBooked
                  )
                  .map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-secondary p-3 rounded-lg mb-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">
                          {booking.startTime} - {booking.endTime}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {booking.clientName}
                        </span>
                      </div>
                    </div>
                  ))}
            </div>
          </Card>

          {/* Formularz */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <User className="mr-2" />
              Formularz rezerwacji
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="clientName">Imię i nazwisko *</Label>
                <Input
                  id="clientName"
                  value={formData.clientName}
                  onChange={(e) =>
                    handleInputChange("clientName", e.target.value)
                  }
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="clientPhone">Telefon *</Label>
                <Input
                  id="clientPhone"
                  type="tel"
                  value={formData.clientPhone}
                  onChange={(e) =>
                    handleInputChange("clientPhone", e.target.value)
                  }
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="clientEmail">Email</Label>
                <Input
                  id="clientEmail"
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) =>
                    handleInputChange("clientEmail", e.target.value)
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="comments">Dodatkowe uwagi</Label>
                <Textarea
                  id="comments"
                  value={formData.comments}
                  onChange={(e) =>
                    handleInputChange("comments", e.target.value)
                  }
                  className="mt-1"
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!formData.startTime || loading}
              >
                {loading ? "Dodawanie..." : "Zarezerwuj wizytę"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
