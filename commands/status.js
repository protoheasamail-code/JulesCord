const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Am I experiencing amnesia?';
            }

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Jules Build Status')
                .setDescription(`Here is my current internal state (AGENTS.md):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorString);

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I tried to read my memory, but something went wrong.' });
            } else {
                await interaction.reply({ content: 'I tried to read my memory, but something went wrong.', ephemeral: true });
            }
        }
    },
};
