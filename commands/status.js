const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Displays the current build progress of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking the code block
            agentsContent = agentsContent.replaceAll('`', '\u200b`');

            // Truncate to avoid Discord's length limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.slice(0, 1800) + '\n\n... content truncated for brevity ...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('JulesCord Build Status')
                .setDescription(`Current state of my autonomous development:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'Monitored by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status:', errorMsg);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('I failed to read my own state file. This is embarrassing.');

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
