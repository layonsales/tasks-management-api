import { env } from "../env.js";
import type { Secret, SignOptions } from "jsonwebtoken";

export const authConfig: {
  jwt: {
    secret: Secret;
    expiresIn: SignOptions["expiresIn"];
  };
} = {
  jwt: {
    secret: env.DATABASE_URL,
    expiresIn: "1d",
  },
};
