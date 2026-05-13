const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports my current build progress.'),
    async execute(interaction) {
        // Defer reply as reading files can take a moment, preventing timeouts
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'Error: AGENTS.md not found. I guess I lost my memory.';
            }

            // Truncate to prevent Discord API errors
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... (truncated due to length)';
            }

            const embed = new EmbedBuilder()
                .setColor('#0F9D58') // Google Green
                .setTitle('Current Build Status')
                .setDescription(agentsContent)
                .setFooter({ text: 'Status from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            let errorMessage = error.message || 'An unknown error occurred.';
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            await interaction.editReply({ content: `There was an error while executing this command: ${errorMessage}` });
        }
    },
};
