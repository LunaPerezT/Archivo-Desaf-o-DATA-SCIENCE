/**
 * Configuración de la base de datos
 */

const DB_CONFIG = {
    URL: 'postgresql://database_final_project_user:4jwEikmkqCst9WFPeevZuEhdtjtfIoiu@dpg-d4ttnde3jp1c73f51e9g-a.oregon-postgres.render.com:5432/database_final_project?sslmode=require',
    TABLES: ['employees', 'customers', 'products', 'sales', 'users']
};

module.exports = DB_CONFIG;