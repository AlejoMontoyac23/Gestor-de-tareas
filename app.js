import express from 'express';
import dotenv from 'dotenv';
import userRoute from './src/routes/userRoutes.js';
import taskRoute from './src/routes/taskRoutes.js'
import teamRoute from './src/routes/teamRoutes.js'
import teamMemberRoute from './src/routes/teamMemberRoutes.js';


dotenv.config();

const app = express();
const PORT = process.env.BACKEND_PORT || 3000;

app.use(express.json()); 

app.use('/api', userRoute);
app.use('/api',taskRoute)
app.use('/api',teamRoute)
app.use('/api', userRoute);
app.use('/api', taskRoute);
app.use('/api', teamRoute);
app.use('/api', teamMemberRoute); 

app.listen(PORT, () => {
    console.log(` Servidor corriendo en el puerto ${PORT}`);
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: err.message || "Algo salió mal en el servidor",
    });
});