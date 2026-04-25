function sanitizeError(error) {
    let errorString = "";
    if (error instanceof Error) {
        errorString = error.stack || error.message;
    } else {
        errorString = String(error);
    }

    const discordToken = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (discordToken) {
        errorString = errorString.replaceAll(discordToken, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== discordToken) {
        errorString = errorString.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errorString;
}

module.exports = {
    sanitizeError,
};
