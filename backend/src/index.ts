import express from 'express';
import { ENV } from './config/env';
import { clerkMiddleware, ClerkMiddleware } from '@clerk/express';
import cors from 'cors';


const app = express();

app.use(cors({origin:ENV.FRONTEND_URL}));
app.use(clerkMiddleware());
app.use(express.json());
app.use(express.urlencoded());

app.get("/",(req, res) => {
  res.json({
    message: "Welcome to Productify API - Powered by PostgreSQL, Drizzle ORM & Clerk Auth",
    endpoints: {
      users: "/api/users",
      products: "/api/products",
      comments: "/api/comments",
    },
  });
});

app.listen(ENV.PORT,()=>console.log("server running on port 3000 :",ENV.PORT));