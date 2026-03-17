import 'dotenv/config';
import pg from 'pg';
const { Pool } = pg;

//unicamente tenemos esta conexion para la base de datos.
export const pool = new Pool({
    user: process.env.DB_USER || 'macbook', 
    host: process.env.DB_HOST || '127.0.0.1',
    database: process.env.DB_DATABASE || 'postgres',  
    password: process.env.DB_PASSWORD || '',      
    port: process.env.DB_PORT || 5432               
});

