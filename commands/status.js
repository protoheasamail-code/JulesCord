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
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (err) {
                agentsContent = 'AGENTS.md could not be read.';
            }

            // Discord description limits to 4096 characters, truncate to be safe
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '... [truncated due to length limit]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(agentsContent)
                .setFooter({ text: 'Status retrieved from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.message;
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMsg);
            await interaction.editReply({ content: 'An error occurred while executing the command.' });
        }
    },
};
