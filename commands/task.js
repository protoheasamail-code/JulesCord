const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Extract the first unchecked task
            const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsContent.match(regex);

            let currentTask = "I don't seem to have any pending tasks right now. Perfection achieved?";
            if (match && match.length > 1) {
                currentTask = match[1].trim();
            }

            // Truncate if necessary (Embed limits)
            if (currentTask.length > 1021) {
                 currentTask = currentTask.substring(0, 1021) + '...';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setAuthor({ name: 'Jules', iconURL: 'https://i.imgur.com/AfFp7pu.png' })
                .setDescription(`Here is what I am autonomously building right now:\n\n**${currentTask}**`)
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Task Tracker', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while consulting my memory.' });
            } else {
                await interaction.reply({ content: 'I encountered an error while consulting my memory.', ephemeral: true });
            }
        }
    },
};
