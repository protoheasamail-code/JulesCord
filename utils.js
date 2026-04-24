function sanitizeError(error) {
    let message = error instanceof Error ? error.message : String(error);

    if (process.env.DISCORD_TOKEN) {
        message = message.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        message = message.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return message;
}

module.exports = {
    sanitizeError
};