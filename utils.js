function sanitizeError(error) {
    if (!error) return error;

    let errorString = typeof error === 'string' ? error : (error.stack || error.message || String(error));

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errorString = errorString.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        errorString = errorString.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errorString;
}

module.exports = {
    sanitizeError
};
