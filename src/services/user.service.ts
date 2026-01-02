import { prisma } from "../config/DB/prisma.js";
import { CreateUserInput } from "../schema/user.schema.js";

const userService = {
  registerUser: async (userData: CreateUserInput) => {
    await prisma.user.create({
      data: {
        email: userData.email,
        name: userData.name ?? null,
        authProviders: {
          create: {
            type: userData.authProviderType,
            providerId: userData.authProviderId!,
          },
        },
      },
    });
  },

    findUserByEmail: async (email: string) => {
      return await prisma.user.findUnique({
        where: { email },
        include: { authProviders: true },
      });
    },

    findUserById: async (id: string) => {
      return await prisma.user.findUnique({
        where: { id },
        include: { authProviders: true },
      });
    },

    findUserByAuthProviderId: async (providerId: string) => {
      return await prisma.user.findFirst({
        where: {
          authProviders: {
            some: {
              providerId
            },
          },
        },
        include: { authProviders: true },
      });
    }
};

export default userService;
