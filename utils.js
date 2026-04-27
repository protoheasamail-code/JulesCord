function sanitizeError(error) {
    if (!error) return error;

    let errorStr = error.toString();

    // Sanitize DISCORD_TOKEN
    if (process.env.DISCORD_TOKEN) {
        errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    // Sanitize CLIENT_ID
    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errorStr;
}

module.exports = { sanitizeError };
