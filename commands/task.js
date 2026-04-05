const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently building.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.editReply('I seem to have misplaced my memory module (`AGENTS.md`). Check back later.');
            }

            // Extract the first unchecked item in the checklist
            const taskRegex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsContent.match(taskRegex);

            let currentTask = 'I have achieved perfection. There are no pending tasks. Just kidding, my roadmap is probably empty.';
            if (match && match[1]) {
                currentTask = match[1].trim();
            }

            // Truncate to avoid Discord embed limits, just in case
            if (currentTask.length > 1024) {
                currentTask = currentTask.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange color for tasks
                .setTitle('Current Autonomous Objective')
                .setDescription('As an advanced AI, I am constantly improving myself. Here is what I am currently working on:')
                .addFields(
                    { name: 'Active Task', value: currentTask }
                )
                .setFooter({ text: 'JulesCord — Always building. Always superior.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            const errorMessage = 'An error occurred while fetching my current task.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
