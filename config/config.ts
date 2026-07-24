import dotenv from 'dotenv'

// dotenv.config({path: __dirname + `/../.env`})
// dotenv.config({path: `./.env`})
dotenv.config()
const config = {

    dbHost: process.env.POSTGRES_HOST,
    dbUser: process.env.POSTGRES_USER,
    dbPassword: process.env.POSTGRES_PASSWORD,
    dbName: process.env.POSTGRES_DB,
    appPort: process.env.APPLICATION_PORT,
    paystackSecret: process.env.PAYSTACK_SECRETE_KEY,
    paystackPublic: process.env.PAYSTACK_PUBLIC_KEY,
    paystackBaseUrl: process.env.PAYSTACK_BASE_URL
}
console.log(config)

export default config;