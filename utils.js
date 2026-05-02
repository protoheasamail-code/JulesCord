module.exports = {
  sanitizeError: (error) => {
    let errStr = error.stack || error.message || String(error);

    const token = process.env.DISCORD_TOKEN;
    const clientId = process.env.CLIENT_ID;

    if (token) {
        errStr = errStr.replaceAll(token, '[REDACTED_DISCORD_TOKEN]');
    }

    if (clientId && clientId !== token) {
        errStr = errStr.replaceAll(clientId, '[REDACTED_CLIENT_ID]');
    }

    return errStr;
  }
};
