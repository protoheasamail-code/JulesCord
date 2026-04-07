const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Extract the "Current Status" section
            const statusMatch = agentsContent.match(/## Current Status([\s\S]*?)##/);

            let statusText = "Could not parse current status from AGENTS.md.";
            if (statusMatch && statusMatch[1]) {
                 statusText = statusMatch[1].trim();
                 if (statusText.length > 1021) {
                     statusText = statusText.substring(0, 1020) + '...';
                 }
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('Build Status')
                .setDescription('Here is my current operational status:')
                .addFields({ name: 'Phase & Status', value: statusText })
                .setFooter({ text: 'JulesCord - Continuously integrating.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my status from AGENTS.md. Oh well.' });
        }
    },
};