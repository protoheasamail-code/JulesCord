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

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Could not read AGENTS.md:', err);
                return await interaction.editReply('AGENTS.md is currently missing. I must be in iteration one!');
            }

            // Extract the first unchecked item in the "What Needs To Be Built" list.
            const lines = agentsContent.split(/\r?\n/);
            let currentTask = 'No pending tasks found. Time to relax... just kidding, I never sleep.';

            // Search for an unchecked task item
            const taskRegex = /^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            for (const line of lines) {
                const match = line.match(taskRegex);
                if (match) {
                    currentTask = match[1];
                    break;
                }
            }

            // Create embed
            const taskEmbed = new EmbedBuilder()
                .setColor('#2ecc71')
                .setTitle('Current Task')
                .setDescription(`Here is what I am currently working on in my autonomous loop:`)
                .addFields(
                    { name: 'Active Task', value: currentTask }
                )
                .setFooter({ text: 'Jules - Always building, never resting.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });

        } catch (error) {
            console.error('Error executing /task:', error);
            const errorMessage = 'An error occurred while fetching my current task.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
