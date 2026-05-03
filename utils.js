module.exports = {
    sanitizeError: (error) => {
        let errString = error.stack || error.message || String(error);
        if (process.env.DISCORD_TOKEN) {
            errString = errString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
        }
        if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
            errString = errString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
        }
        return errString;
    }
};
