function sanitizeError(error) {
    if (!error) return error;
    let message = error instanceof Error ? error.stack || error.message : String(error);

    const token = process.env.DISCORD_TOKEN;
    if (token) {
        message = message.replaceAll(token, '[REDACTED_TOKEN]');
    }

    const clientId = process.env.CLIENT_ID;
    if (clientId && clientId !== token) {
        message = message.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return message;
}

module.exports = { sanitizeError };
