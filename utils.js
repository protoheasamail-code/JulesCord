module.exports = {
    sanitizeError: (error) => {
        let str = String(error);

        if (process.env.DISCORD_TOKEN) {
            str = str.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
        }

        if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
            str = str.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
        }

        return str;
    }
};