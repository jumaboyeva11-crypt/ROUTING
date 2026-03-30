// get ('/room') + ? = query
// get ('/room: id' ) 
// put ('/room: id')
// post ('/room')
// dalete ('/room: id')

export interface room {
    id: number,
    name: string,
    adress: string,
    capacity: number
};

export const rooms: room[] = [
  { id: 1, name: "Conference Hall A", adress: "Toshkent, Chilonzor", capacity: 50 },
  { id: 2, name: "Meeting Room B", adress: "Toshkent, Yunusobod", capacity: 20 },
  { id: 3, name: "VIP Room", adress: "Toshkent, Shayxontohur", capacity: 10 },
  { id: 4, name: "Training Room 1", adress: "Toshkent, Mirzo Ulug‘bek", capacity: 30 },
  { id: 5, name: "Lecture Hall", adress: "Toshkent, Olmazor", capacity: 100 },
  { id: 6, name: "Small Meeting Room", adress: "Toshkent, Sergeli", capacity: 8 },
  { id: 7, name: "Conference Hall B", adress: "Toshkent, Bektemir", capacity: 60 },
  { id: 8, name: "Workshop Room", adress: "Toshkent, Yakkasaroy", capacity: 25 },
  { id: 9, name: "Event Hall", adress: "Toshkent, Uchtepa", capacity: 150 },
  { id: 10, name: "Discussion Room", adress: "Toshkent, Mirobod", capacity: 15 }
];