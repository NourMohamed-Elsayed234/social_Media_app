
import { GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";

export const say_hi_type = new GraphQLObjectType({
  name: "say_hi_type",
  fields: {
    name: {
      type: GraphQLString,
    },
    age: {
      type: GraphQLInt,
    },
  },
});

export const welcome_type = new GraphQLObjectType({
  name: "welcome_type",
  fields: {
    name: {
      type: GraphQLString,
    },
    age: {
      type: GraphQLInt,
    },
  },
});

export const bonjour_type = new GraphQLObjectType({
  name: "bonjour_type",
  fields: {
    name: {
      type: GraphQLString,
    },
    age: {
      type: GraphQLInt,
    },
  },
});
export const comonnsava = new GraphQLObjectType({
  name: "comonnsava_type",
  fields: {
    name: {
      type: GraphQLString,
    },
    age: {
      type: GraphQLInt,
    },
  },
});
