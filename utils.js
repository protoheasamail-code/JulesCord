function sanitizeError(errorStr) {
    if (!errorStr || typeof errorStr !== 'string') return errorStr;
    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    let sanitized = errorStr;
    if (token) {
        sanitized = sanitized.replaceAll(token, '[REDACTED_TOKEN]');
    }
    if (clientId && clientId !== token) {
        sanitized = sanitized.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }
    return sanitized;
}

module.exports = { sanitizeError };
