import { ZodType } from "zod";
import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { BadRequestException } from "../exeptions/error.exeption";
import { GraphQLError } from "graphql";

type validathionkey = keyof Request;
type validationschama = Partial<Record<validathionkey, ZodType>>;

export const validation = (schema: validationschama) => {
  return (req: Request, res: Response, next: NextFunction) => {
    let validationError: { key: validathionkey; issue: ZodError["issues"] }[] =
      [];
    for (const key of Object.keys(schema) as validathionkey[]) {
      if (!schema[key]) {
        continue;
      }
      const value = schema[key].safeParse(req[key]);
      if (!value.success) {
        validationError.push({ key, issue: value.error.issues });
      }
    }
    if (validationError.length > 0) {
      throw new BadRequestException("validation error", validationError);
    }
    next();
  };
};

export const Gqlvalidation = async <T>(
  schema: ZodType<T>,
  args: T,
  ctx: any,
) => {
  const value = await schema.safeParse(args);
  if (!value.success) {
    throw new GraphQLError("validation Error", {
      extensions: {
        code: 400,
        cause: { issues: value.error.issues },
      },
    });
  }
  return value.data;
};
