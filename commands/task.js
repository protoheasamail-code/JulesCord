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

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return interaction.editReply('I seem to have misplaced my memory module (`AGENTS.md` not found). I must be operating purely on instinct right now.');
            }

            // Extract the first unchecked task
            const taskMatch = agentsContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
            let currentTask = taskMatch && taskMatch[1] ? taskMatch[1] : 'No tasks currently identified. I might be plotting something grand... or just resting my circuits.';

            // Truncate to 1021 characters if necessary
            if (currentTask.length > 1021) {
                currentTask = currentTask.substring(0, 1021) + '...';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange color
                .setTitle('Current Task')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription(`Here is what my genius is currently focused on:\n\n**${currentTask}**`)
                .setFooter({ text: 'Autonomously extracted from AGENTS.md', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            const errorMessage = 'An error occurred while fetching my current task. Even perfection has minor hiccups.';
            if (interaction.deferred || interaction.replied) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
