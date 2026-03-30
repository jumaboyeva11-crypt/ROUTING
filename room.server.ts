import { rooms,room } from "./src.modules/room.db";

export class RoomServer {
    getAll(){
        return rooms;
    }

    getOneRoomById (id: number){
        const room = rooms.find((u) => u.id === id);
        return{
            rooms,
        };
    };

    createRoom(data: any) {
        const newRoom = {
            id: rooms.length + 1, // Avtomatik ID berish
            name: data.name,
            adress: data.adress, // Rasmdagi kabi 'adress' (bitta 'd' bilan)
            capacity: Number(data.capacity) || 0 // Raqamga o'girish
        };

        rooms.push(newRoom);
        return newRoom;
    }
};

// room.service.js
export const createRoom = (data: any) => {
  const newRoom = {
    id: rooms.length + 1, // Avtomatik ID berish
    name: data.name,
    adress: data.adress, // Rasmdagi kabi 'adress' (bitta 'd' bilan)
    capacity: Number(data.capacity) || 0 // Raqamga o'girish
  };

  rooms.push(newRoom);
  return newRoom;
};












