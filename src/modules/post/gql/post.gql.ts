import { GraphQLString } from "graphql";
import { resolve } from "nodemailer/lib/shared/url.js";

import {  getOnePosttype } from "./post.type.gql";
import { postresolver } from "./post.resolver";
import { createPostArgs } from "./post.args.gql";

export class Postgql{
    constructor(){

    }
    registerQuery(){
        return{
            getOnePost:{
                type:getOnePosttype,
                args:{
                postId:{type:GraphQLString}
                },
                resolve:postresolver.getOnePost,
            },
        }
    }
    registerMutation(){
        return{
            createPost:{
                type:GraphQLString,
                args:createPostArgs,
                resolve:postresolver.createPost,
            }
        }
    }
}

export const postgql = new Postgql()
