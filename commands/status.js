const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not read AGENTS.md';
            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            }

            // Truncate text to 1900 characters to prevent DiscordAPIError for exceeding 2000 chars limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated due to length)';
            }

            await interaction.editReply(`Here is my current build progress, straight from my memory core:\n\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error executing status command:', error);
            const errorMsg = 'An error occurred while trying to read my status.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};