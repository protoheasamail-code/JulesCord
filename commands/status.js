const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        let agentsContent = '';
        try {
            const filePath = path.join(__dirname, '..', 'AGENTS.md');
            agentsContent = fs.readFileSync(filePath, 'utf8');
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '... [truncated due to length]';
            }
        } catch (error) {
            agentsContent = 'Failed to read AGENTS.md';
        }

        const embed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('JulesCord Build Status')
            .setDescription(`Here is my current internal state (from AGENTS.md):\n\n\`\`\`md\n${agentsContent}\n\`\`\``)
            .setFooter({ text: 'Continuously updated autonomously' })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
