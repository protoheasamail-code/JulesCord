const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');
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
                await interaction.editReply('AGENTS.md file not found.');
                return;
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let truncatedContent = content;

            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '... (truncated)';
            }

            await interaction.editReply(`Here is my current status, straight from my memory:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            } catch (followUpError) {
                console.error('Failed to send error message:', sanitizeError(followUpError));
            }
        }
    },
};