const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read my internal state directly from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid 2000 character limit in Discord API
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [Truncated due to Discord API limits. So much progress, so little space!]';
                }

                await interaction.editReply({
                    content: `Here's what I'm currently tracking in my internal state:\n\n\`\`\`markdown\n${content}\n\`\`\``
                });
            } else {
                await interaction.editReply('AGENTS.md is missing. Did I forget to create my own brain?');
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply('There was an error reading my status. Typical file system nonsense.');
        }
    },
};