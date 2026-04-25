const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('Cannot find my memory! The `AGENTS.md` file seems to be missing.');
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let replyText = `**Current Build Status (AGENTS.md):**\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            if (replyText.length > 1800) {
                replyText = replyText.substring(0, 1795) + '...`\`\`';
            }

            await interaction.editReply(replyText);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to check my status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to check my status.', ephemeral: true });
            }
        }
    },
};
