function sanitizeError(error) {
    if (!error) return error;

    let errorString = error instanceof Error ? error.stack || error.message : String(error);

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token && typeof token === 'string') {
        errorString = errorString.replaceAll(token, '[REDACTED_TOKEN]');
    }

    // Only redact CLIENT_ID if it's different from the token to avoid replacing [REDACTED_TOKEN]
    if (clientId && typeof clientId === 'string' && clientId !== token) {
        errorString = errorString.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    if (error instanceof Error) {
        const newError = new Error(errorString);
        newError.name = error.name;
        // Keep original stack but with redacted values
        newError.stack = errorString;
        return newError;
    }

    return errorString;
}

module.exports = {
    sanitizeError
};
