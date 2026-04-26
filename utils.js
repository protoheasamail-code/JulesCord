function sanitizeError(errorOrString) {
    let str = typeof errorOrString === 'string' ? errorOrString :
             (errorOrString instanceof Error ? errorOrString.stack || errorOrString.message : String(errorOrString));

    if (process.env.DISCORD_TOKEN) {
        str = str.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
    }

    // Avoid redacting CLIENT_ID if it's the exact same string as DISCORD_TOKEN
    // to prevent replacing [REDACTED_TOKEN] or causing issues if fake values match.
    if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
        str = str.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
    }

    return str;
}

module.exports = { sanitizeError };
