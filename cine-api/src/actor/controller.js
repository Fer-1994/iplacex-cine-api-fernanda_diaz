import { ObjectId } from 'mongodb'
import client from '../common/db.js'
import { Actor } from './actor.js'

const actorCollection = client.db('cine-db').collection('actores')
const peliculaCollection = client.db('cine-db').collection('peliculas')

async function handleInsertActorRequest(req, res) {
    let data = req.body

    await peliculaCollection.findOne({ nombre: data.idPelicula })
    .then(async (pelicula) => {
        if (pelicula === null) return res.status(404).send('La película no existe')

        let actor = { ...Actor }
        actor._id = new ObjectId()
        actor.idPelicula = pelicula._id.toString()
        actor.nombre = data.nombre
        actor.edad = parseInt(data.edad)
        actor.estaRetirado = data.estaRetirado
        actor.premios = data.premios

        await actorCollection.insertOne(actor)
        .then((data) => {
            if (data === null) return res.status(400).send('Error al guardar el actor')
            return res.status(201).send(actor)
        })
        .catch((e) => { return res.status(500).send({ error: e.message }) })
    })
    .catch((e) => {
        return res.status(500).send({ error: e.message })
    })
}

async function handleGetActoresRequest(req, res) {
    await actorCollection.find({}).toArray()
    .then((data) => { return res.status(200).send(data) })
    .catch((e) => { return res.status(500).send({ error: e.message }) })
}

async function handleGetActorByIdRequest(req, res) {
    let id = req.params.id

    try {
        let oid = ObjectId.createFromHexString(id)

        await actorCollection.findOne({ _id: oid })
        .then((data) => {
            if (data === null) return res.status(404).send('Actor no encontrado')
            return res.status(200).send(data)
        })
        .catch((e) => {
            return res.status(500).send({ error: e.message })
        })
    } catch (e) {
        return res.status(400).send('Id mal formado')
    }
}

async function handleGetActoresByPeliculaIdRequest(req, res) {
    let idPelicula = req.params.pelicula

    await actorCollection.find({ idPelicula: idPelicula }).toArray()
    .then((data) => {
        if (data.length === 0) return res.status(404).send('No hay actores para esa película')
        return res.status(200).send(data)
    })
    .catch((e) => {
        return res.status(500).send({ error: e.message })
    })
}

export default {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
}