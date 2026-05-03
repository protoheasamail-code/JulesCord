require('dotenv').config();

function sanitizeError(error) {
    let errorMessage = error.stack || error.message || String(error);

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errorMessage = errorMessage.replaceAll(token, '[REDACTED_TOKEN]');
    }

    if (clientId && clientId !== token) {
        errorMessage = errorMessage.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errorMessage;
}

module.exports = {
    sanitizeError
};
