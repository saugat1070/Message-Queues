import nodemailer from 'nodemailer';
import { Env } from './env.config';

export const transporter = nodemailer.createTransport({
    service: 'gmail',
    secure: false,
    auth:{
        user: Env.emailUser,
        pass: Env.emailPassword
    }
})