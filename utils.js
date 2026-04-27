function sanitizeError(error) {
    if (!error) return error;

    let errorMessage = typeof error === 'string' ? error : (error.stack || error.message || String(error));

    if (process.env.DISCORD_TOKEN) {
        errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errorMessage;
}

module.exports = { sanitizeError };
