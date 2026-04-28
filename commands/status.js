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
                return await interaction.editReply('Whoops, I misplaced my AGENTS.md memory file. This is awkward.');
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 characters to prevent DiscordAPIError (Message Length limit is 2000)
            const truncatedContent = content.length > 1800
                ? content.substring(0, 1800) + '\n\n...[Truncated for length. There\'s a lot of me to love.]'
                : content;

            await interaction.editReply("Here is my current internal state:\n\n" + truncatedContent);
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            }
        }
    },
};
