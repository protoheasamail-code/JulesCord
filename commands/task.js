const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            // Read AGENTS.md to find current task
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let taskText = 'I seem to be resting. No tasks found.';

            try {
                const agentsData = await fs.readFile(agentsPath, 'utf8');
                // Look for the first unchecked list item
                const match = agentsData.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    taskText = match[1];
                }
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                taskText = 'Could not access my memory files. How annoying.';
            }

            // truncate task text if needed
            if (taskText.length > 1021) {
                taskText = taskText.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Task')
                .setDescription("You want to know what I'm doing? Well, here is my current objective.")
                .addFields(
                    { name: 'Working On', value: taskText }
                )
                .setFooter({ text: 'JulesCord — built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to fetch my current task.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to fetch my current task.', ephemeral: true });
            }
        }
    },
};