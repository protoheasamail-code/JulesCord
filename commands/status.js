const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            let statusText;
            if (fs.existsSync(agentsFilePath)) {
                statusText = fs.readFileSync(agentsFilePath, 'utf8');
                // Standard Discord Message Constraint: truncate to avoid DiscordAPIError
                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '\n...[truncated]';
                }
            } else {
                statusText = "AGENTS.md file not found. It seems I haven't written my memory yet.";
            }

            await interaction.editReply({
                content: `Here is my current state:\n\n\`\`\`markdown\n${statusText}\n\`\`\``
            });
        } catch (error) {
            console.error('Error executing /status:', error);
            const errorMessage = 'An error occurred while trying to fetch my status.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
