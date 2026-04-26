function sanitizeError(errorOrMessage) {
    let str = typeof errorOrMessage === 'string' ? errorOrMessage : (errorOrMessage.stack || errorOrMessage.message || String(errorOrMessage));

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token && str.includes(token)) {
        str = str.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token && str.includes(clientId)) {
        str = str.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return str;
}

module.exports = {
    sanitizeError
};
