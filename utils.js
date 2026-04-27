module.exports = {
    sanitizeError: function(errorString) {
        if (!errorString) return errorString;
        let sanitized = String(errorString);

        if (process.env.DISCORD_TOKEN) {
            sanitized = sanitized.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
        }
        if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
            sanitized = sanitized.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
        }

        return sanitized;
    }
};