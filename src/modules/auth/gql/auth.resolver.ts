
export class AuthResolver {
  constructor() {}
  sayHi(parent: unknown, args: any) {
    {
      return {
        name: args.name,
        age: args.age,
      };
    }
  }
  welcom(parent: unknown, args: any) {
    {
      return {
        name: args.name,
        age: args.age,
        role: args.role,
      };
    }
  }
  bonjour(parent: unknown, args: any) {
    {
      return {
        name: args.name,
        age: args.age,
      };
    }
  }
  comonnsava(parent: unknown, args: any) {
    {
      return {
        name: args.name,
        age: args.age,
        role: args.role,
      };
    }
  }
}

export const authResolver = new AuthResolver();
