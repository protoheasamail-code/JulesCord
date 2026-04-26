const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('AGENTS.md does not exist. That is... odd. I seem to have lost my memory.');
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let truncatedContent = agentsContent;

            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '\n\n...[Truncated due to Discord limits]';
            }

            await interaction.editReply(`Here is my current state, directly from my memory:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error.stack || error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply('I encountered an error trying to read my state.');
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my state.', ephemeral: true });
            }
        }
    },
};