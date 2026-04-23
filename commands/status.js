const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply("AGENTS.md not found. I guess I haven't started yet... or I deleted my own memory.");
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let replyContent = `**JulesCord Build Status:**\n\n\`\`\`markdown\n${content}\n\`\`\``;

            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '...\n```\n(Truncated for Discord)';
            }

            await interaction.editReply(replyContent);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
