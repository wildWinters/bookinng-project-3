import { create } from "zustand";
import {
  fetchRooms,
  createRoom,
  updateRoom,
  deleteRoom,
} from "@/shared/lib/firestore";
import type { Room } from "@/shared/lib/firestore";

interface RoomState {
  rooms: Room[];
  loading: boolean;
  loadRooms: () => Promise<void>;
  addRoom: (name: string, description: string, capacity: number) => Promise<void>;
  editRoom: (
    id: string,
    data: { name?: string; description?: string; capacity?: number }
  ) => Promise<void>;
  removeRoom: (id: string) => Promise<void>;
}

export const useRoomStore = create<RoomState>((set) => ({
  rooms: [],
  loading: false,
  
  loadRooms: async () => {
    set({ loading: true });
    try {
      const rooms = await fetchRooms();
      set({ rooms });
    } catch (error) {
      console.error("Failed to load rooms:", error);
    } finally {
      set({ loading: false });
    }
  },
  
  addRoom: async (name, description, capacity = 1) => {
    set({ loading: true });
    try {
      const newRoom = await createRoom({
        name,
        description: description || '',
        capacity,
      });
      set((state) => ({
        rooms: [...state.rooms, { ...newRoom, capacity }],
      }));
    } catch (error) {
      console.error("Failed to add room:", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  editRoom: async (id, data) => {
    set({ loading: true });
    try {
      await updateRoom(id, data);
      set((state) => ({
        rooms: state.rooms.map((room) =>
          room.id === id ? { ...room, ...data, updatedAt: new Date().toISOString() } : room
        ),
      }));
    } catch (error) {
      console.error(`Failed to update room ${id}:`, error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  removeRoom: async (id: string) => {
    if (!confirm("Ви впевнені, що хочете видалити цю кімнату?")) {
      return;
    }

    set({ loading: true });
    try {
      await deleteRoom(id);
      set((state) => ({
        rooms: state.rooms.filter((room) => room.id !== id),
      }));
    } catch (error) {
      console.error(`Failed to delete room ${id}:`, error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));
