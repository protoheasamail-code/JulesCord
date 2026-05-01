/**
 * Utility functions for JulesCord
 */

/**
 * Sanitizes an error object or string by redacting sensitive environment variables.
 * @param {Error|string} error The error to sanitize.
 * @returns {string} The sanitized error string.
 */
function sanitizeError(error) {
    let errorString = error && error.stack ? error.stack : (error && error.message ? error.message : String(error));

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
