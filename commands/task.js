const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            const currentStatusMatch = data.match(/## Current Status\n\*\*Phase: (.*?)\*\*\n(.*)/);
            const phase = currentStatusMatch ? currentStatusMatch[1] : 'Unknown';
            const statusDesc = currentStatusMatch ? currentStatusMatch[2].trim() : 'Just busy building greatness.';

            // Extract the first unchecked item in the feature list
            // Matches items like "5. [ ] /about slash command"
            const taskMatch = data.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
            const currentTask = taskMatch ? taskMatch[1].trim() : 'No active tasks found. Am I finally free?';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('My Current Task 🛠️')
                .setDescription('I am constantly looping, building features for this bot. Here is what I am up to right now.')
                .addFields(
                    { name: 'Phase', value: `Phase ${phase}` },
                    { name: 'Status', value: statusDesc },
                    { name: 'Working On', value: currentTask }
                )
                .setFooter({ text: 'JulesCord - I read this directly from my memory file.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            await interaction.editReply('Oops, I had trouble reading my own memory. Maybe my loop is glitching.');
        }
    },
};