function sanitizeError(errorObj) {
    let errorMessage = typeof errorObj === 'string' ? errorObj : (errorObj instanceof Error ? errorObj.stack || errorObj.message : String(errorObj));

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errorMessage = errorMessage.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        errorMessage = errorMessage.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errorMessage;
}

module.exports = { sanitizeError };
