import express, { type Request, type Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet'
import dotenv from 'dotenv';
import { InMemoryUserRepository } from '@infrastructure/repositories/InMemoryUserRepository.js';
import { BcryptPasswordService } from 'infrastructure/services/BcryptPasswordService.js';
import { JwtService } from 'infrastructure/services/JWTService.js';
import { RegisterUser } from 'application/user-case/RegisterUser.js';
import { LoginUser } from 'application/user-case/LoginUser.js';
import { AuthController } from './presentation/controllers/AuthController.js';
import { authRoutes } from './presentation/routes/auth.routes.js';
import { UserRepository } from '@infrastructure/repositories/UserRepository.js';
import { errorMiddleware } from '@presentation/middlewares/error.middleware.js';

dotenv.config();

const app = express();

app.get('/health', (req: Request, res: Response) => {
  res.json({ message: 'Server is running!' });
});


const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(helmet());
app.use(express.json());

//infrastructure
const userRepository = new UserRepository();
const passwordService = new BcryptPasswordService();
const jwtService = new JwtService();

//application
const registerUser = new RegisterUser(userRepository, passwordService);
const loginUser = new LoginUser(userRepository, passwordService, jwtService);


//controller
const authController = new AuthController(registerUser, loginUser);

//routes
app.use('/api/auth', authRoutes(authController));

//error handling middleware
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});