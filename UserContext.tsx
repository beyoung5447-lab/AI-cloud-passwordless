import { createContext } from "react";
export interface User{
  userId:string;
  name:string;
}
export interface UserContextType{
  user: User | null;
  login:(user:User) => void;
  logout:()=> void;
}
export const UserContext = createContext<UserContextType | null>(null);
