const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = 'AGENTS.md file not found. I guess I lost my memory.';
            }

            // Truncate to 1800 characters to prevent DiscordAPIError for long messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[TRUNCATED due to Discord length limits]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Jules Build Status')
                .setDescription(content)
                .setFooter({ text: 'JulesCord — Built autonomously' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorStr = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorStr);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};