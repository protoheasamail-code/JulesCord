function sanitizeError(errorString) {
    if (!errorString) return errorString;

    let sanitized = errorString;
    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        sanitized = sanitized.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        sanitized = sanitized.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return sanitized;
}

module.exports = {
    sanitizeError
};
