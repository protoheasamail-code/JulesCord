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
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md file not found.';
            }

            // Truncate to 1800 characters to prevent DiscordAPIError
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n...[TRUNCATED]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(agentsContent)
                .setFooter({ text: 'JulesCord Status — Built by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorString);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
