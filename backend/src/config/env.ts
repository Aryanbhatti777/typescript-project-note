import 'dotenv/config';


function requireEnv(variable: string): string | never {
    
    if (!process.env[variable]) {
        throw new Error(`Environment variable ${variable} is required`)
    }
    return process.env[variable]
}

interface Env{
    MONGO_URI: string
}

const env: Readonly<Env> = {
    MONGO_URI: requireEnv("MONGO_URI")
}

export default env;