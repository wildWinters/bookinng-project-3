"use client";
import { useParams } from "react-router-dom";
import { Button } from "@/shared/shad-cn/button";
import BookingForm from "./booking-form/components/booking-form";
import { useBookingsPage } from "./hook/use-booking-page";

export default function BookingsPage() {
  const { roomId } = useParams<{ roomId: string }>();

  if (!roomId) {
    return <div>Invalid room ID</div>;
  }

  const {
    bookings,
    loading,
    editingBooking,
    showForm,
    handleAddClick,
    handleEditClick,
    handleCloseForm,
    removeBooking,
  } = useBookingsPage(roomId);

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <Button onClick={handleAddClick}>Додати бронювання</Button>

      {showForm && (
        <BookingForm
          roomId={roomId}
          id={editingBooking ?? undefined}
          initialData={
            editingBooking
              ? bookings.find((b) => b.id === editingBooking)
              : undefined
          }
          onClose={handleCloseForm}
        />
      )}

      {loading && <p>Завантаження...</p>}

      <div className="space-y-4">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="p-4 border rounded-md flex justify-between items-center bg-gray-50"
          >
            <div>
              <h3 className="font-semibold">{b.title}</h3>
              <p className="text-sm text-gray-600">{b.description}</p>
              <p className="text-sm text-gray-500">
                {new Date(b.startTime).toLocaleString()} -{" "}
                {new Date(b.endTime).toLocaleString()}
              </p>
            </div>
            <div className="space-x-2">
              <Button size="sm" onClick={() => handleEditClick(b.id)}>
                Редагувати
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => removeBooking(b.id)}
              >
                Видалити
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
