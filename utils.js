function sanitizeError(error) {
    if (!error) return error;

    let errString = typeof error === 'string' ? error : (error.stack || error.message || String(error));

    // Redact DISCORD_TOKEN
    if (process.env.DISCORD_TOKEN) {
        errString = errString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    // Redact CLIENT_ID only if it's different from the token to avoid redundant replacements or replacing the REDACTED string
    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errString = errString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errString;
}

module.exports = {
    sanitizeError
};
