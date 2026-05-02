const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        // Acknowledge the interaction early to prevent timeout during file reads
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'Error: AGENTS.md not found. Am I losing my memory?';
            }

            // Truncate to ensure it fits within Discord's 2000 char limits for embeds and messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length]';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`Here's what I've been working on:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomously built by Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply('There was an error while trying to read my memory file.');
        }
    },
};