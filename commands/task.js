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

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsFilePath, 'utf8');

            const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/g;
            let match;
            const uncheckedTasks = [];

            while ((match = regex.exec(agentsContent)) !== null) {
                if (match[1]) {
                    uncheckedTasks.push(match[1]);
                }
            }

            const currentTask = uncheckedTasks.length > 0 ? uncheckedTasks[0] : 'No current tasks found in my backlog. I might be planning my next move.';

            // Truncate the currentTask to fit within the 1024 character limit of an embed field
            const truncatedTask = currentTask.length > 1021 ? currentTask.substring(0, 1021) + '...' : currentTask;

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('Current Task')
                .setDescription('Here is what I am currently working on:')
                .addFields(
                    { name: 'Active Task', value: truncatedTask }
                )
                .setFooter({ text: 'JulesCord - Always busy.' });

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
