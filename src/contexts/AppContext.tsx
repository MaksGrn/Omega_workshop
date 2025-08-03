import React, { createContext, useContext, useReducer, ReactNode } from "react";

// Types
export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in hours
  price: number;
}

export interface BookingSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  service?: Service;
  clientName?: string;
  clientPhone?: string;
  clientEmail?: string;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  description: string;
  workHours: number;
  partsCost: number;
  images: string[];
  videoUrl?: string;
  mainImage: string;
}

export interface AppState {
  services: Service[];
  bookings: BookingSlot[];
  selectedDate: string;
  vehicles: Vehicle[];
}

// Actions
type AppAction =
  | { type: "ADD_BOOKING"; payload: BookingSlot }
  | { type: "SET_SELECTED_DATE"; payload: string }
  | { type: "CANCEL_BOOKING"; payload: string };

// Initial state
const initialState: AppState = {
  services: [
    {
      id: "1",
      name: "Modernizacja zawieszenia",
      description:
        "Kompletna modernizacja układu zawieszenia dla samochodów terenowych",
      duration: 8,
      price: 3500,
    },
    {
      id: "2",
      name: "Tuning silnika",
      description: "Optymalizacja i zwiększenie mocy silnika",
      duration: 6,
      price: 2500,
    },
    {
      id: "3",
      name: "Renowacja karoserii",
      description: "Kompletna renowacja i zabezpieczenie antykorozyjne",
      duration: 12,
      price: 4500,
    },
    {
      id: "4",
      name: "Instalacja wyposażenia off-road",
      description: "Montaż wyciągarek, lamp, orurowania ochronnego",
      duration: 4,
      price: 1800,
    },
  ],
  bookings: [
    {
      id: "1",
      date: "2024-07-25",
      startTime: "08:00",
      endTime: "16:00",
      isBooked: true,
      service: {
        id: "1",
        name: "Modernizacja zawieszenia",
        description:
          "Kompletna modernizacja układu zawieszenia dla samochodów terenowych",
        duration: 8,
        price: 3500,
      },
      clientName: "Jan Kowalski",
    },
    {
      id: "2",
      date: "2024-07-26",
      startTime: "09:00",
      endTime: "13:00",
      isBooked: false,
    },
  ],
  selectedDate: new Date().toISOString().split("T")[0],
  vehicles: [
    {
      id: "1",
      make: "Honda",
      model: "Accord CL9",
      year: 2005,
      description:
        "Kompleksowy remont układu zawieszenia wraz z naprawą układu przeniesienia napędu. ",
      workHours: 45,
      partsCost: 2000,
      mainImage: "/honda.png",
      images: ["/honda.png", "/honda.png", "/placeholder.svg"],
      videoUrl: "/hondafilm.mp4",
    },
    {
      id: "2",
      make: "Toyota",
      model: "Land Cruiser 100",
      year: 2003,
      description:
        "Renowacja klasycznego Land Cruisera. Odrestaurowanie silnika, wymiania całego układu zawieszenia, renowacja wnętrza oraz kompletne lakierowanie. Auto wróciło do pełnej sprawności technicznej i estetycznej.",
      workHours: 120,
      partsCost: 25000,
      mainImage: "/placeholder.svg",
      images: [
        "/placeholder.svg",
        "/placeholder.svg",
        "/placeholder.svg",
        "/placeholder.svg",
      ],
    },
    {
      id: "3",
      make: "Land Rover",
      model: "Defender 90",
      year: 2010,
      description:
        "Modernizacja brytyjskiego Defendera z elementami retro. Instalacja nowego systemu audio, LED-ów, climatronic oraz sportowych foteli. Zachowano oryginalny charakter pojazdu dodając nowoczesne rozwiązania.",
      workHours: 65,
      partsCost: 12000,
      mainImage: "/placeholder.svg",
      images: ["/placeholder.svg", "/placeholder.svg"],
      videoUrl: "https://example.com/video2.mp4",
    },
  ],
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "ADD_BOOKING":
      return {
        ...state,
        bookings: [...state.bookings, action.payload],
      };
    case "SET_SELECTED_DATE":
      return {
        ...state,
        selectedDate: action.payload,
      };
    case "CANCEL_BOOKING":
      return {
        ...state,
        bookings: state.bookings.filter(
          (booking) => booking.id !== action.payload
        ),
      };
    default:
      return state;
  }
}

// Context
const AppContext = createContext<
  | {
      state: AppState;
      dispatch: React.Dispatch<AppAction>;
    }
  | undefined
>(undefined);

// Provider
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
