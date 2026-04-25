const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let truncatedContent = agentsContent;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '... [Truncated due to length]';
            }
            await interaction.editReply("Here is my current status based on AGENTS.md:\n\n" + truncatedContent);
        } catch (error) {
            console.error(sanitizeError(error.toString()));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else if (interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            }
        }
    },
};
