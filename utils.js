function sanitizeError(error) {
    let errorStr = error.stack || error.message || String(error);

    const discordToken = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (discordToken) {
        errorStr = errorStr.replaceAll(discordToken, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== discordToken) {
        errorStr = errorStr.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errorStr;
}

module.exports = {
    sanitizeError
};
