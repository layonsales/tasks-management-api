// tipagem para usar em request.user em ensure-authenticated já que request não reconhece request.user

declare namespace Express {
  export interface Request {
    user?: {
      id: string;
      role: string;
    };
  }
}
