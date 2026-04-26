function sanitizeError(error) {
    if (!error) return error;

    let errorStr = typeof error === 'string' ? error : (error.stack || error.message || String(error));

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errorStr = errorStr.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        errorStr = errorStr.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    if (typeof error === 'object' && error !== null) {
        // Return a new error object with the sanitized message/stack, but don't mutate the original yet
        // A simple approach is just returning the sanitized string, as most loggers handle strings well
        return errorStr;
    }

    return errorStr;
}

module.exports = { sanitizeError };
