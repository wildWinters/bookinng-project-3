"use client";
import { Button } from "@/shared/shad-cn/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/shad-cn/card";
import { Plus, Pencil, Trash2, Calendar } from "lucide-react";
import { Badge } from "@/shared/shad-cn/badge";
import { format } from "date-fns";
import { uk } from "date-fns/locale";
import RoomForm from "./room-form/components/room-form";
import { useRoomsPage } from "./hook/use-room-page";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/shad-cn/dialog";


export default function RoomsPage() {
  const {
    rooms,
    loading,
    editingRoom,
    showForm,
    handleAddClick,
    handleEditClick,
    handleCloseForm,
    removeRoom,
  } = useRoomsPage();

  return (
    <div className="flex flex-col justify-center min-h-screen min-w-[100vw]  mx-auto p-6 max-w-6xl">
      <div className="flex flex-col  justify-between items-center gap-[20px] mb-8">
        <h1 className="text-[clamp(10px,5vw,20px)] font-bold">Переговорні кімнати</h1>
        <Button onClick={handleAddClick} className="gap-2">
          <Plus className="h-4 w-4" />
          Додати кімнату
        </Button>
      </div>

      <Dialog open={showForm} onOpenChange={(open) => !open && handleCloseForm()}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingRoom ? 'Редагувати кімнату' : 'Додати нову кімнату'}</DialogTitle>
          </DialogHeader>
          <RoomForm
            id={editingRoom ?? undefined}
            initialName={
              editingRoom ? rooms.find((r) => r.id === editingRoom)?.name || "" : ""
            }
            initialDescription={
              editingRoom
                ? rooms.find((r) => r.id === editingRoom)?.description || ""
                : ""
            }
            initialCapacity={
              editingRoom
                ? rooms.find((r) => r.id === editingRoom)?.capacity || 1
                : 1
            }
            onClose={handleCloseForm}
          />
        </DialogContent>
      </Dialog>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : rooms.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <Calendar className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium">Немає переговорних кімнат</h3>
          <p className="mt-1 text-sm text-gray-500">Створіть свою першу кімнату, щоб почати</p>
          <div className="mt-6">
            <Button onClick={handleAddClick}>
              <Plus className="h-4 w-4 mr-2" />
              Додати кімнату
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <Card key={room.id} className="flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{room.name}</CardTitle>
                    {room.updatedAt && (
                      <CardDescription className="text-xs mt-1">
                        Оновлено: {format(new Date(room.updatedAt), 'PPp', { locale: uk })}
                      </CardDescription>
                    )}
                  </div>
                  <Badge variant="outline" className="ml-2">
                    {room.capacity || 'Невідомо'} місць
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">
                  {room.description || 'Опис відсутній'}
                </p>
              </CardContent>
              <CardFooter className="flex justify-end gap-2 pt-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleEditClick(room.id)}
                  className="gap-1"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Змінити</span>
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    if (confirm('Ви впевнені, що хочете видалити цю кімнату?')) {
                      removeRoom(room.id);
                    }
                  }}
                  className="gap-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Видалити</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
