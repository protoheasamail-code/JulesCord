const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let fileContent;
            try {
                fileContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return interaction.reply({ content: 'Could not read AGENTS.md. Perhaps I am modifying my own memory?', ephemeral: true });
            }

            // Extract the current task (the first unchecked item)
            // Look for patterns like "5. [ ] Task description"
            const todoMatch = fileContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            const currentTask = todoMatch ? todoMatch[1].trim() : 'I seem to have run out of tasks. Time for world domination?';

            const embed = new EmbedBuilder()
                .setColor('#ffcc00')
                .setTitle('Current Task')
                .setDescription(currentTask)
                .setFooter({ text: 'Reading from AGENTS.md' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while fetching my current task.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching my current task.', ephemeral: true });
            }
        }
    },
};
