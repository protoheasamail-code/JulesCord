const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it\'s currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Has someone wiped my brain?' });
                return;
            }

            const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the first unchecked task
            const taskRegex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsMdContent.match(taskRegex);

            let currentTask = "I don't seem to have a specific task right now. Perhaps I am just pondering my own brilliance.";
            if (match && match[1]) {
                currentTask = match[1];
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription('Here is what I am currently focusing on.')
                .addFields(
                    { name: 'Task', value: currentTask }
                )
                .setFooter({ text: 'JulesCord — Autonomously building the future' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing the /task command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing the /task command!', ephemeral: true });
            }
        }
    },
};
