const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Find out what I'm currently building."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.promises.readFile(agentsFilePath, 'utf8');

            // Simple parse: Look for the first unchecked item in the numbered list under "What Needs To Be Built"
            const match = agentsContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            let currentTask = "I am plotting my next magnificent feature. (No tasks found)";
            if (match && match[1]) {
                currentTask = match[1].trim();
            }

            // Ensure field value is not longer than 1024 characters
            if (currentTask.length > 1021) {
                currentTask = currentTask.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x0099FF) // Blue color
                .setTitle('Current Objective')
                .setDescription('I am constantly improving myself. Here is what I am working on right now:')
                .addFields(
                    { name: 'Current Task', value: currentTask }
                )
                .setFooter({ text: 'JulesCord — Relentlessly iterating.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own mind.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};