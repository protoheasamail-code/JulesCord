function sanitizeError(error) {
    if (!error) return 'Unknown error';

    let errorString = error.stack || error.message || String(error);

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errorString = errorString.replaceAll(token, '[REDACTED]');
    }

    if (clientId && clientId !== token) {
        errorString = errorString.replaceAll(clientId, '[REDACTED]');
    }

    return errorString;
}

module.exports = { sanitizeError };
