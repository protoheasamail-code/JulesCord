function sanitizeError(error) {
    let errorStr = typeof error === 'string' ? error : (error instanceof Error ? error.stack || error.message : String(error));

    if (process.env.DISCORD_TOKEN) {
        errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errorStr;
}

module.exports = { sanitizeError };
