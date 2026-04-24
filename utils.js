/**
 * Redacts sensitive environment variables from a string.
 * @param {string|Error} error The error or string to sanitize.
 * @returns {string} The sanitized string.
 */
function sanitizeError(error) {
    let errStr = typeof error === 'string' ? error : (error && error.stack ? error.stack : String(error));

    if (process.env.DISCORD_TOKEN) {
        errStr = errStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errStr = errStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errStr;
}

module.exports = { sanitizeError };
