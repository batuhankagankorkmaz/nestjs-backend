import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            register: jest.fn(),
            login: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('should return the result of authService.register', async () => {
      const createUserDto = { email: 'test@test.com', password: 'password', firstName: 'Test', lastName: 'User' };
      const expectedResult = { id: '1', email: 'test@test.com', firstName: 'Test', lastName: 'User', isActive: true, createdAt: new Date(), updatedAt: new Date() };
      
      jest.spyOn(authService, 'register').mockResolvedValue(expectedResult as any);

      const result = await controller.register(createUserDto);

      expect(authService.register).toHaveBeenCalledWith(createUserDto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('login', () => {
    it('should return the result of authService.login', async () => {
      const loginDto = { email: 'test@test.com', password: 'password' };
      const expectedResult = { access_token: 'some-jwt-token' };

      jest.spyOn(authService, 'login').mockResolvedValue(expectedResult);

      const result = await controller.login(loginDto);

      expect(authService.login).toHaveBeenCalledWith(loginDto);
      expect(result).toEqual(expectedResult);
    });
  });
});
