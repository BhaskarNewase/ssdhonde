import * as grpc from '@grpc/grpc-js'
import * as dotenv from 'dotenv'

dotenv.config();

const PORT = process.env.GRPC_PORT || 50051;
const HOST = process.env.HOST;

const server = new grpc.Server();

server.bindAsync(`${HOST}:${PORT}`, grpc.ServerCredentials.createInsecure(), ()=>{
    console.log("server is running on port" + PORT.toString())
});