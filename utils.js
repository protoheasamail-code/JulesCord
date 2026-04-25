function sanitizeError(errorOrString) {
    if (!errorOrString) return errorOrString;

    let sanitized = typeof errorOrString === 'string' ? errorOrString : errorOrString.stack || errorOrString.toString();

    if (process.env.DISCORD_TOKEN) {
        sanitized = sanitized.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        sanitized = sanitized.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return sanitized;
}

module.exports = { sanitizeError };
