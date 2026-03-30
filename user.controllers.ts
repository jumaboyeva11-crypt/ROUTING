// users.controller.ts
import { rooms,room } from "./src.modules/room.db";
import { Request, Response } from 'express';
import { pupil } from './userServise'; // Service'ni import qilamiz
import { UserService} from './userServise'; // Service'ni import qilamiz
import { RoomServer } from './room.server'; // Room Service'ni import qilamiz
export class UserController {
  getUsers() {
    return pupil;
  }  
}

// users.controller.ts 

export class UsersController {

  // Service'dan bir nusxa olamiz
  // private — tashqaridan o'zgartirib bo'lmaydi
  private service = new  UserService();

  // GET /users — barcha foydalanuvchilar
  getAll = (req: Request, res: Response) => {
    const users = this.service.getAllUsers(); // Service'ga ishni topshiramiz

    res.json({
      success: true,
      data: users
    });
  };

  // GET /users/:id — bitta foydalanuvchi
  getOne = (req: Request, res: Response) => {
    const id = Number(req.params.id); // URL dan id olamiz: /users/1 → id=1
    const pupil = this.service.getAllUsers();

    // Topilmasa 404 qaytaramiz
    if (!pupil) {
      return res.status(404).json({
        success: false,
        error: "Foydalanuvchi topilmadi"
      });
    }

    res.json({ success: true, data: pupil });
  };

  // POST /users — yangi foydalanuvchi yaratish
  create = (req: Request, res: Response) => {
    const { name, email } = req.body; // Bodydan ma'lumot olamiz

    // Majburiy maydonlarni tekshiramiz
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: "Ism va email kiritilishi shart"
      });
    }

    const result = this.service.getAllUsers()
    
    if (!result) {
      return res.status(400).json(result);
    }

    res.status(201).json(result); // 201 = yaratildi
  };
}

// room.controller.js
export class RoomController {
  // RoomServer'dan bir nusxa olamiz
  private roomService = new RoomServer();

  // 2. Arrow function ko'rinishida yozish va tiplarni berish
  create = async (req: Request, res: Response) => {
    try {
      const { name, adress, capacity } = req.body;

      // 3. Tekshiruv (Validation)
      if (!name || !adress || !capacity) {
        return res.status(400).json({
          success: false,
          message: "Ism, adress va sig'imni kiritish shart!"
        });
      }

      // 4. Servisni chaqirish
      const newRoom = this.roomService.createRoom({ name, adress, capacity });

      return res.status(201).json({
        success: true,
        data: newRoom
      });
    } catch (error: any) {
      return res.status(500).json({ success: false, error: error.message });
    }
  };
}

