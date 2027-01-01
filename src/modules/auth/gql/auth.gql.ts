
import { bonjour_type, comonnsava, say_hi_type, welcome_type } from "./auth.types.gql";
import { bonjour_args, comonnsava_args, say_hi_arges, welcom_arges } from "./auth.args.gql";
import { authResolver } from "./auth.resolver";

export class AuthGql {
  constructor() {}
  regesterQuery() {
    return {
      sayhi: {
        type: say_hi_type,
        args: say_hi_arges,
        resolve: authResolver.sayHi,
      },
      welcome: {
        type: welcome_type,
        args: welcom_arges,
        resolve: authResolver.welcom,
      },
    };
  }
  regesterMutation() {
    return {
      bonjour: {
        type: bonjour_type,
        args: bonjour_args,
        resolve: authResolver.bonjour,
      },
      comonnsava: {
        type:comonnsava,
        args:comonnsava_args,
        resolve: authResolver.comonnsava,
      },
    };
  }
}

export const authgql = new AuthGql();
