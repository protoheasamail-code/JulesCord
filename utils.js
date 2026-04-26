function sanitizeError(errorStr) {
    if (!errorStr) return errorStr;
    let sanitized = String(errorStr);

    if (process.env.DISCORD_TOKEN) {
        sanitized = sanitized.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        sanitized = sanitized.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return sanitized;
}

module.exports = {
    sanitizeError
};
