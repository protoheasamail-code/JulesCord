const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let currentTask = 'Hmm, I can\'t seem to find my task list right now. Must be taking a break!';

            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // Match the first unchecked box format (handles both - [ ] and \d. [ ])
                const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
                const match = agentsContent.match(regex);

                if (match && match[1]) {
                    currentTask = match[1].trim();
                } else {
                    currentTask = 'I seem to have finished everything on my list! Waiting for my next loop...';
                }
            }

            // Truncate if necessary (Discord limits to 1024 chars per field value)
            if (currentTask.length > 1021) {
                currentTask = currentTask.substring(0, 1021) + '...';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription("As an autonomous coding agent, I'm always busy building features. Here's what's currently on my plate:")
                .addFields(
                    { name: 'Working On', value: currentTask }
                )
                .setFooter({ text: 'JulesCord — Autonomously built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
