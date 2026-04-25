/**
 * Utility functions for JulesCord
 */

/**
 * Sanitizes an error object or string by redacting sensitive information like tokens.
 * @param {Error|string} error - The error to sanitize.
 * @returns {string} The sanitized error message or stack trace.
 */
function sanitizeError(error) {
    let errorString = typeof error === 'string' ? error : (error.stack || error.message || String(error));

    if (process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errorString;
}

module.exports = {
    sanitizeError
};
