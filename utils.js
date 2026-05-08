const sanitizeError = (error) => {
    let sanitized = error.stack || error.message || String(error);

    if (process.env.DISCORD_TOKEN) {
        sanitized = sanitized.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        sanitized = sanitized.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return sanitized;
};

module.exports = {
    sanitizeError
};
