"use client";
import { useEffect, useState } from "react";
import { useRoomStore } from "../store/use-room-store";

export function useRoomsPage() {
  const { rooms, loadRooms, removeRoom, loading } = useRoomStore();
  const [editingRoom, setEditingRoom] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  const handleAddClick = () => {
    setShowForm(true);
    setEditingRoom(null);
  };

  const handleEditClick = (id: string) => {
    setEditingRoom(id);
    setShowForm(true);
  };

  const handleCloseForm = () => setShowForm(false);

  return {
    rooms,
    loading,
    editingRoom,
    showForm,
    handleAddClick,
    handleEditClick,
    handleCloseForm,
    removeRoom,
  };
}
