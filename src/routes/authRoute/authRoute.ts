import { Router } from "express";
import { login} from "../../controllers/authController/authController";
import { freshAccessToken } from "../../controllers/authController/refreshToken";
;

const authRoute=Router();

//user login route
authRoute.post('/login',login)

//user login token regenerate
authRoute.post("/refresh",freshAccessToken)


export default authRoute;