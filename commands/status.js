const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'AGENTS.md not found or cannot be read.';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 characters to prevent DiscordAPIError (max 2000)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            await interaction.editReply({ content: agentsContent });
        } catch (error) {
            console.error(sanitizeError(error.stack || error.toString()));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
