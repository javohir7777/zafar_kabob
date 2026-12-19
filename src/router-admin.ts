import express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controllers";

/* Restaurant */
routerAdmin.get("/", restaurantController.goHome);
routerAdmin
  .get("/login", restaurantController.getLogin)
  .post("/login", restaurantController.processLogin);
routerAdmin
  .get("/signup", restaurantController.getSignup)
  .post("/signup", restaurantController.processSignup);

routerAdmin.get("/logout", restaurantController.logout);
routerAdmin.get("/check-me", restaurantController.checkAuthSession);

/* Product */
routerAdmin.get("/product/all", restaurantController.getAllProduct);
routerAdmin.get("/product/create", restaurantController.createNewProduct);
routerAdmin.get("/product/:id", restaurantController.updateChosenProduct);

/* User */

export default routerAdmin;
