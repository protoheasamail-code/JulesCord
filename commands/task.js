const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently building.'),
    async execute(interaction) {
        try {
            const agentsFile = path.join(process.cwd(), 'AGENTS.md');
            const data = await fs.readFile(agentsFile, 'utf8');

            // Find the first unchecked task
            const lines = data.split(/\r?\n/);
            let currentTask = 'No current task found. I might be plotting something big.';

            for (const line of lines) {
                if (line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/)) {
                    currentTask = line.trim();
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Task')
                .setDescription("Here is what I am currently working on:")
                .addFields(
                    { name: 'Task', value: currentTask }
                )
                .setFooter({ text: 'Always building, always improving.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I am too busy building to tell you what I am building right now. (Error reading AGENTS.md)', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I am too busy building to tell you what I am building right now. (Error reading AGENTS.md)', ephemeral: true });
            }
        }
    },
};
