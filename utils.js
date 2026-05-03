function sanitizeError(error) {
    let errorText = error.stack || error.message || String(error);

    if (process.env.DISCORD_TOKEN) {
        errorText = errorText.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorText = errorText.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
    }

    return errorText;
}

module.exports = {
    sanitizeError,
};