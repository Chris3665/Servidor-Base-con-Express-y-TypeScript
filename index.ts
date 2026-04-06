import express from 'express';
import type { Request, Response, Application } from 'express';

// Inicializando la aplicación de Express
const app: Application = express();
const PORT: number = 3000;

// Middleware para asegurar que podamos procesar/enviar JSON correctamente
app.use(express.json());




// Ruta 1 (Base): Mensaje de bienvenida

app.get('/', (req: Request, res: Response): void => {
    res.json({ 
        mensaje: '¡Bienvenido a mi servidor con Node.js y TypeScript!' 
    });
});


// Ruta 2 (Params): Parámetro dinámico

// Tipamos los parametros de la ruta para que 'id' sea estrictamente un string
app.get('/usuario/:id', (req: Request<{ id: string }>, res: Response): void => {
    const userId: string = req.params.id;
    
    res.json({
        estatus: 'exito',
        mensaje: 'Usuario consultado correctamente',
        datos: {
            idUsuario: userId
        }
    });
});




// Ruta 3 (Query): Parámetros de búsqueda

// Definimos una interfaz para tipar el query string de forma segura
interface BuscarQuery {
    nombre?: string;
}

// Pasamos la interfaz al cuarto parámetro genérico de Request (Params, ResBody, ReqBody, ReqQuery)
app.get('/buscar', (req: Request<{}, {}, {}, BuscarQuery>, res: Response): void => {
    const nombreBuscado = req.query.nombre;

    if (nombreBuscado) {
        res.json({
            estatus: 'exito',
            mensaje: `Busqueda procesada para el término: ${nombreBuscado}`,
            resultados: []
        });
    } else {
        res.status(400).json({
            estatus: 'error',
            mensaje: 'Por favor, incluye el parámetro de búsqueda ?nombre=valor en la URL.'
        });
    }
});





// Levantar el Servidor

app.listen(PORT, (): void => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});