import { DefaultUser } from 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: User;
    accessToken?: string;
    refreshToken?: string;
  }

  interface User {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    username?: string;
    role?: string;
    merchant?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT { 
    accessToken?: string;
    refreshToken?: string;
    username?: string;
    role?: string;
    merchant?: string;
  }
}
