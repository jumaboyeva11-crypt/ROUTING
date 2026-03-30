import express from "express";
import userRoutes from "../user.route";

const app = express();

app.use(express.json());
app.use(userRoutes);

const port = 3000;
export class Server {
  start() {
    console.log("Server started");
  }
}

app.get("/users", (req,res) => {
  console.log(req.query.name);
  
  
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});