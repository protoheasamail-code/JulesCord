/**
 * Utility functions for JulesCord
 */

function sanitizeError(errorString) {
    if (!errorString || typeof errorString !== 'string') {
        try {
            errorString = String(errorString);
        } catch (e) {
            return '[Error could not be stringified]';
        }
    }

    let sanitized = errorString;

    // Redact DISCORD_TOKEN
    const token = process.env.DISCORD_TOKEN;
    if (token) {
        sanitized = sanitized.replaceAll(token, '[REDACTED_TOKEN]');
    }

    // Redact CLIENT_ID if it differs from the token
    const clientId = process.env.CLIENT_ID;
    if (clientId && clientId !== token) {
        sanitized = sanitized.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return sanitized;
}

module.exports = { sanitizeError };
