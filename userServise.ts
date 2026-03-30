import { User } from "./src.modules/user.model";

export const pupil = [
  {
    id: 1,
    fullName: "John Doe",
    adress: "Yangibozor City",
    phone: "+998911234567",
    date: "1992-02-02",
    class: 11,
  },
  {
    id: 2,
    fullName: "Ali Valiyev",
    adress: "Tashkent City",
    phone: "+998901234567",
    date: "1993-03-03",
    class: 10,
  },
  {
    id: 3,
    fullName: "Gulnora Karimova",
    adress: "Samarkand City",
    phone: "+998921234567",
    date: "1994-04-04",
    class: 9,
  },
  {
    id: 4,
    fullName: "Rustam Akhmedov",
    adress: "Bukhara City",
    phone: "+998931234567",
    date: "1995-05-05",
    class: 8,
  },
  {
    id: 5,
    fullName: "Dilnoza Tursunova",
    adress: "Khiva City",
    phone: "+998941234567",
    date: "1996-06-06",
    class: 7,
  },
  {
    id: 6,
    fullName: "Bekzod Ismailov",
    adress: "Andijan City",
    phone: "+998951234567",
    date: "1997-07-07",
    class: 6,
  },
  {
    id: 7,
    fullName: "Madina Yusupova",
    adress: "Fergana City",
    phone: "+998961234567",
    date: "1998-08-08",
    class: 5,
  },
  {
    id: 8,
    fullName: "Javlon Rakhimov",
    adress: "Namangan City",
    phone: "+998971234567",
    date: "1999-09-09",
    class: 4,
  },
  {
    id: 9,
    fullName: "Zarina Saidova",
    adress: "Nukus City",
    phone: "+998981234567",
    date: "2000-10-10",
    class: 3,
  },
  {
    id: 10,
    fullName: "Otabek Kadirov",
    adress: "Termez City",
    phone: "+998991234567",
    date: "2001-11-11",
    class: 2,
  },
];

export class UserController {
  getUsers() {
    return pupil;
  }
}

const users: User[] = [
  { id: 1, name: "Asal", email: "asal@gmail.com" },
  { id: 2, name: "Tom", email: "tom@gmail.com" }
];

export class UserService {

  getAllUsers() {
    return users;
  }

  findById(id: number) {
    const user = users.find(u => u.id === id);
    return user;
  }

}



