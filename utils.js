module.exports = {
    sanitizeError: function(error) {
        let errorString = error.stack || error.message || String(error);

        if (process.env.DISCORD_TOKEN) {
            errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
        }

        if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
            errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
        }

        return errorString;
    }
};
