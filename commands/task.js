const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Jules describes what it's currently working on (reads AGENTS.md)"),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = data.match(regex);

            let currentTask = 'No pending tasks found. I might be dreaming of electric sheep.';
            if (match && match.length > 1) {
                currentTask = match[1];
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription(`Here is what I'm currently working on, because transparency is key when you're an autonomous AI:\n\n**${currentTask}**`)
                .setFooter({ text: 'Read directly from my neural pathways (AGENTS.md)' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while reading my tasks. I might be having a moment.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while reading my tasks. I might be having a moment.', ephemeral: true });
            }
        }
    },
};
