import React, { createContext, useState, ReactNode, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "./AuthContext";

export type Booking = {
  id: number;
  service_id: number;
  service_name: string;
  booking_date: string;
  booking_time: string;
  status: string;
  notes?: string;
};

type BookingContextType = {
  bookings: Booking[];
  fetchBookings: () => Promise<void>;
  addBooking: (booking: any) => Promise<boolean>;
  loading: boolean;
};

export const BookingContext = createContext<BookingContextType>({
  bookings: [],
  fetchBookings: async () => { },
  addBooking: async () => false,
  loading: false,
});

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  const fetchBookings = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const res = await api.get(`/bookings/user/${user.id}`);
      if (res.data.success) {
        setBookings(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const addBooking = async (bookingData: any) => {
    try {
      const res = await api.post("/bookings", {
        ...bookingData,
        user_id: user?.id,
      });
      if (res.data.success) {
        await fetchBookings(); // Refresh list after adding
        return true;
      }
      return false;
    } catch (err) {
      console.error("Error adding booking:", err);
      return false;
    }
  };

  return (
    <BookingContext.Provider
      value={{ bookings, fetchBookings, addBooking, loading }}
    >
      {children}
    </BookingContext.Provider>
  );
};
