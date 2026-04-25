function sanitizeError(errorOrString) {
    let output = '';
    if (errorOrString instanceof Error) {
        output = errorOrString.stack || errorOrString.message;
    } else {
        output = String(errorOrString);
    }

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        output = output.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        output = output.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return output;
}

module.exports = {
    sanitizeError
};
