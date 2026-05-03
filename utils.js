function sanitizeError(error) {
    let errorString = error.stack || error.message || String(error);

    const token = process.env.DISCORD_TOKEN;
    if (token) {
        errorString = errorString.replaceAll(token, '[REDACTED_DISCORD_TOKEN]');
    }

    const clientId = process.env.CLIENT_ID;
    if (clientId && clientId !== token) {
        errorString = errorString.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errorString;
}

module.exports = { sanitizeError };
