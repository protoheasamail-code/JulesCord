const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        let content = '';
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            content = fs.readFileSync(agentsPath, 'utf8');
        } catch (error) {
            content = 'Error reading AGENTS.md. I guess even an AI forgets its memory sometimes.';
        }

        if (content.length > 1800) {
            content = content.substring(0, 1800) + '...\n\n[Content truncated due to Discord limits]';
        }

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('JulesCord Build Status')
            .setDescription(`\`\`\`md\n${content}\n\`\`\``)
            .setFooter({ text: 'Status verified autonomously by Jules' })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
