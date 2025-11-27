import mysql from 'mysql2/promise';

async function createDb() {
    try {
        const connection = await mysql.createConnection({
            host: '127.0.0.1',
            port: 3306,
            user: 'root',
            password: 'Dhanush@7777',
        });
        await connection.query(`CREATE DATABASE IF NOT EXISTS hotel;`);
        console.log('Database "hotel" created or already exists.');
        await connection.end();
    } catch (error) {
        console.error('Error creating database:', error);
        process.exit(1);
    }
}

createDb();
