function sanitizeError(errorOrString) {
    let str = typeof errorOrString === 'string' ? errorOrString :
             (errorOrString instanceof Error ? errorOrString.stack || errorOrString.message : String(errorOrString));

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        str = str.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        str = str.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return str;
}

module.exports = {
    sanitizeError
};
