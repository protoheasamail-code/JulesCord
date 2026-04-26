function sanitizeError(errorText) {
    let sanitizedText = errorText;

    const discordToken = process.env.DISCORD_TOKEN;
    if (discordToken && typeof discordToken === 'string') {
        sanitizedText = sanitizedText.replaceAll(discordToken, '[REDACTED_TOKEN]');
    }

    const clientId = process.env.CLIENT_ID;
    if (clientId && typeof clientId === 'string' && clientId !== discordToken) {
        sanitizedText = sanitizedText.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return sanitizedText;
}

module.exports = { sanitizeError };
