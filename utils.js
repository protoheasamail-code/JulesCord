function sanitizeError(errorText) {
    if (typeof errorText !== 'string') {
        errorText = String(errorText);
    }
    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errorText = errorText.replaceAll(token, '[REDACTED_TOKEN]');
    }
    if (clientId && clientId !== token) {
        errorText = errorText.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }
    return errorText;
}

module.exports = { sanitizeError };
