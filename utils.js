const sanitizeError = (error) => {
    let errorString = error.stack || error.message || String(error);

    if (process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
    }

    return errorString;
};

module.exports = {
    sanitizeError
};
