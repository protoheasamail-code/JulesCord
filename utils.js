function sanitizeError(error) {
    if (!error) return error;

    let errString = typeof error === 'string' ? error : (error.stack || error.toString());

    if (process.env.DISCORD_TOKEN) {
        errString = errString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errString = errString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errString;
}

module.exports = { sanitizeError };
