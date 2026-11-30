import pg_promise from "pg-promise";

const pgp = pg_promise();
if (process.env.NODE_ENV === 'test' && (!process.env.POSTGRES_DB || !process.env.POSTGRES_DB.endsWith('_test'))) {
    throw new Error('Tests require a database name ending in _test');
}

const dbConfig = {
    host: process.env.POSTGRES_HOST || 'db',
    port: 5432,
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD
};

if (!globalThis.__pgPromiseDb) {
    globalThis.__pgPromiseDb = pgp(dbConfig);

    globalThis.__pgPromiseDb.connect()
        .then(obj => {
            console.log('Database connection successful');
            obj.done();
        })
        .catch(error => {
            console.log('ERROR:', error.message || error);
        });
}

const db = __pgPromiseDb;


/**
 * @param {string} email
 */
async function getUserByEmail(email) {
    return db.oneOrNone(
        'SELECT email, password, name FROM users WHERE email = $1',
        [email]
    );
}

/**
 * @param {string} session 
 * @param {string | null} name
 * @param {string | null} password
 */
async function updateInfo(session,name,password){
    const row = await db.one("SELECT email FROM sessions WHERE token_hash=$1;",[session]);
    const email = row.email;
    console.log(email);
    if(name && password){
        await db.none("UPDATE users SET name = $1, password= $2 WHERE email = $3;",[name,password,email]);
    }else if(name){
        await db.none("UPDATE users SET name = $1 WHERE email = $2;",[name,email]);
    }else if(password){
        await db.none("UPDATE users SET password = $1 WHERE email = $2;",[password,email]);
    }

}

/**
 * @param {{ email: string, name: string, passwordHash: string }} user
 */
async function createUser({ email, name, passwordHash }) {
    await db.none(
        'INSERT INTO users (email, password, name, salt) VALUES ($1, $2, $3, $4)',
        [email, passwordHash, name, '']
    );
}
/**
 * @param {{ email: string, tokenHash: string, expiresAt: Date }} session
 */
async function createSession({ email, tokenHash, expiresAt }) {
    await db.none(
        'INSERT INTO sessions (token_hash, email, expires_at) VALUES ($1, $2, $3)',
        [tokenHash, email, expiresAt]
    );
}

/**
 * @param {string} tokenHash
 */
async function getUserBySessionHash(tokenHash) {
    return db.oneOrNone(
        `SELECT u.email, u.name
         FROM sessions s
         JOIN users u ON u.email = s.email
         WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
        [tokenHash]
    );
}

/**
 * @param {string} tokenHash
 */
async function deleteSession(tokenHash) {
    await db.none('DELETE FROM sessions WHERE token_hash = $1', [tokenHash]);
}

export { db, pgp, getUserByEmail, createUser, createSession, updateInfo, getUserBySessionHash, deleteSession };
