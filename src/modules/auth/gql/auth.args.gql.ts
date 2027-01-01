
import { GraphQLEnumType, GraphQLInt, GraphQLString } from "graphql";
import { userEnum } from "../../../common/enums/user.enum";

export const say_hi_arges = {
  name: { type: GraphQLString },
  age: { type: GraphQLInt },
  role: {
    type: new GraphQLEnumType({
      name: "role",
      values: {
        user: { value: userEnum.User },
        admin: { value: userEnum.admin },
      },
    }),
  },
};

export const welcom_arges = {
  name: { type: GraphQLString },
  age: { type: GraphQLInt },
  role: {
    type: new GraphQLEnumType({
      name: "welcom_role",
      values: {
        user: { value: userEnum.User },
        admin: { value: userEnum.admin },
      },
    }),
  },
};

export const bonjour_args = {
  name: { type: GraphQLString },
  age: { type: GraphQLInt },
  role: {
    type: new GraphQLEnumType({
      name: "bonjour_role",
      values: {
        user: { value: userEnum.User },
        admin: { value: userEnum.admin },
      },
    }),
  },
};

export const comonnsava_args = {
  name: { type: GraphQLString },
  age: { type: GraphQLInt },
  role: {
    type: new GraphQLEnumType({
      name: "comonnsava_role",
      values: {
        user: { value: userEnum.User },
        admin: { value: userEnum.admin },
      },
    }),
  },
};
