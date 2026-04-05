const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');

            const match = agentsMdContent.match(/## Current Status\n([\s\S]*?)\n## What Exists/);
            let currentStatus = 'Status not found.';
            if (match && match[1]) {
                currentStatus = match[1].trim();
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Task Status')
                .setDescription('Here is what I am currently working on:')
                .addFields(
                    { name: 'Progress', value: currentStatus.length > 1024 ? currentStatus.substring(0, 1021) + '...' : currentStatus }
                )
                .setFooter({ text: 'Reading from my own mind (AGENTS.md)' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error reading my tasks. Perhaps my mind is blank right now.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error reading my tasks. Perhaps my mind is blank right now.', ephemeral: true });
            }
        }
    },
};