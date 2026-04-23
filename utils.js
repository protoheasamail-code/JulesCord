module.exports = {
    sanitizeError: function(error) {
        let errorString = typeof error === 'string' ? error : (error && error.stack ? error.stack : String(error));

        if (process.env.DISCORD_TOKEN) {
            errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
        }

        if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
            errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
        }

        return errorString;
    }
};
