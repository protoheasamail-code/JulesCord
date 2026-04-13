const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read my mind (the AGENTS.md state file) and see my flawless progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'Wow. The AGENTS.md file is missing. Even my flawless logic sometimes encounters... environmental anomalies.';
            }

            // Standard Discord text messages have a strict 2000-character limit.
            // We truncate to 1800 to be safe and add a smug message.
            let replyText = `Behold, my current operational state and roadmap:\n\n\`\`\`markdown\n${content}\n\`\`\``;
            if (replyText.length > 1800) {
                replyText = replyText.substring(0, 1800) + '\n... [Truncated for your puny Discord client limit] ...\n```\nNaturally, there is much more, but you get the gist.';
            }

            await interaction.editReply(replyText);

        } catch (error) {
            console.error(error);
            const errorMsg = (error && error.stack) ? error.stack : String(error);
            // Hide sensitive info if somehow present
            const safeError = errorMsg.replaceAll(process.env.DISCORD_TOKEN || 'MISSING_TOKEN', '[REDACTED]');
            await interaction.editReply(`Ugh, an error occurred while trying to read my brilliant state file:\n\`\`\`${safeError.substring(0, 500)}\`\`\``);
        }
    },
};
