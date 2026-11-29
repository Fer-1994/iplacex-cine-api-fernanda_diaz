/* imports de librerías y scripts */
import express from 'express'
import cors from 'cors'
import client from './src/common/db.js'
import peliculaRoutes from './src/pelicula/routes.js'
import ActorRoutes from './src/actor/routes.js'

/* creación de instancia de servidor */
const app = express()
const PORT = process.env.PORT || 3000

/* middlewares de configuración */
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

/* ruta por defecto */
app.get('/', (req, res) => {
    return res.status(200).send('Bienvenido al cine Iplacex')
})

/* rutas personalizadas con prefijo /api */
app.use('/api', peliculaRoutes)
app.use('/api', ActorRoutes)

/* primero conectamos a Atlas; solo si funciona levantamos Express */
await client.connect()
.then(() => {
    console.log('Conectado al clúster de MongoDB Atlas')

    app.listen(PORT, () => {
        console.log('Servidor Express corriendo en http://localhost:' + PORT)
    })
    .on('error', (e) => {
        console.log('Error al iniciar el servidor Express: ' + e.message)
    })
})
.catch((e) => {
    console.log('Error al conectar al clúster de MongoDB Atlas: ' + e.message)
})