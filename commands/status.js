const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to avoid Discord's 2000 character limit in embeds/messages
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated]';
                }
            } else {
                content = 'AGENTS.md not found. Have I not created my memory file yet? Impossible.';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Always improving, always tracking' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            await interaction.editReply('I encountered an error trying to read my own mind (AGENTS.md). Embarrassing.');
        }
    },
};
