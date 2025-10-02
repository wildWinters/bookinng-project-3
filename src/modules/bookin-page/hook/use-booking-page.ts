"use client";
import { useEffect, useState } from "react";
import { useBookingStore } from "../store/use-booking-store";

export function useBookingsPage(roomId: string) {
  const { bookings, loadBookings, removeBooking, loading } = useBookingStore();
  const [editingBooking, setEditingBooking] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadBookings(roomId);
  }, [roomId, loadBookings]);

  const handleAddClick = () => {
    setShowForm(true);
    setEditingBooking(null);
  };

  const handleEditClick = (id: string) => {
    setEditingBooking(id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  return {
    bookings,
    loading,
    editingBooking,
    showForm,
    handleAddClick,
    handleEditClick,
    handleCloseForm,
    removeBooking,
  };
}
