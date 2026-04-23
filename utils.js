function sanitizeError(error) {
    if (!error) return error;

    let errorString = typeof error === 'string' ? error : (error.stack || error.message || error.toString());

    if (process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errorString;
}

module.exports = { sanitizeError };
