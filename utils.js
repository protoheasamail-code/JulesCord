function sanitizeError(error) {
    if (!error) return error;

    let errString = error.toString();
    if (error.stack) {
        errString = error.stack;
    } else if (typeof error === 'object') {
        try {
            errString = JSON.stringify(error);
        } catch (e) {
            errString = error.toString();
        }
    }

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errString = errString.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        errString = errString.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errString;
}

module.exports = {
    sanitizeError
};
