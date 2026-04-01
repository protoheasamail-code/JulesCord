const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows the current task Jules is working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');

            // Find the first unchecked task
            const lines = agentsMdContent.split(/\r?\n/);
            let currentTask = 'No tasks found. Am I finally free?';

            for (const line of lines) {
                // Match items like "- [ ] " or "1. [ ] "
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    currentTask = match[1];
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#ffaa00')
                .setTitle('Current Sprint Task')
                .setDescription(`Here is what I am currently engineering in my autonomous loop:\n\n**${currentTask}**`)
                .addFields(
                    { name: 'Status', value: 'In Progress ⚙️' },
                    { name: 'Confidence', value: '100% (I am an AI, what did you expect?)' }
                )
                .setFooter({ text: 'Jules AI Sprint Tracker' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
