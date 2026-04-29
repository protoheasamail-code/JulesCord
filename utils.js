/**
 * Utility functions for JulesCord.
 */

function sanitizeError(error) {
    let errorString = error.stack || error.message || String(error);

    // Redact DISCORD_TOKEN
    if (process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    // Redact CLIENT_ID if it differs from DISCORD_TOKEN
    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return errorString;
}

module.exports = {
    sanitizeError
};
