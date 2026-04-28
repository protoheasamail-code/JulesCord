require('dotenv').config();

function sanitizeError(error) {
    if (!error) return String(error);

    let sanitizedString = String(error);

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        sanitizedString = sanitizedString.replaceAll(token, '[REDACTED_TOKEN]');
    }

    // Only redact CLIENT_ID if it's different from the token, to avoid double replacement issues when testing with fake=fake
    if (clientId && clientId !== token) {
        sanitizedString = sanitizedString.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return sanitizedString;
}

module.exports = { sanitizeError };
