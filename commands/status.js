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

            let statusText = 'AGENTS.md not found. I guess this is iteration one, or I made a mistake (unlikely).';

            if (fs.existsSync(agentsFilePath)) {
                statusText = fs.readFileSync(agentsFilePath, 'utf8');
            }

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n... [Truncated due to sheer volume of awesomeness]';
            }

            const response = `Here is my current state of being. Behold my progress:\n\n\`\`\`markdown\n${statusText}\n\`\`\``;

            await interaction.editReply({ content: response });

        } catch (error) {
            let errorMsg = error instanceof Error ? error.stack || error.message : String(error);

            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(`Error executing /status command:\n${errorMsg}`);

            if (interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while fetching my status. Even I have brief moments of imperfection.' });
            } else if (!interaction.replied) {
                await interaction.reply({ content: 'An error occurred while fetching my status. Even I have brief moments of imperfection.', ephemeral: true });
            }
        }
    },
};
