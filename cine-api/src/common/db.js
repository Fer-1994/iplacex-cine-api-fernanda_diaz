import { MongoClient, ServerApiVersion } from 'mongodb'

const uri = 'mongodb+srv://fernandapatriciadiazgomez_db_user:mgo0fxAEPG8EkyXU@eva-u3-express.qo8tvoa.mongodb.net/'

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
})

export default client