const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports on my build progress.'),
    async execute(interaction) {
        // Acknowledge the interaction early to avoid timeout
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = '*AGENTS.md not found. Am I experiencing amnesia?*';
            }

            // Truncate to 1800 characters to stay safely under Discord's 2000 char embed limit
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated for length. I have been busy.]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00) // Green for status ok
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is a glimpse into my mind (AGENTS.md):\n\n\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord • Autonomous State Reporter' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorStr = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorStr);
            await interaction.editReply({ content: 'I encountered an error trying to read my own state. How embarrassing.' });
        }
    },
};
