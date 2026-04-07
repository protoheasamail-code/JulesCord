const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on the agent state.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');
            let fileContent;

            try {
                fileContent = await fs.readFile(agentsFilePath, 'utf8');
            } catch (error) {
                console.error('[Error reading AGENTS.md]:', error);
                const errorEmbed = new EmbedBuilder()
                    .setColor(0xFF0000)
                    .setTitle('Task Lookup Failed')
                    .setDescription("I couldn't find or read my `AGENTS.md` file. Even a genius misplaces things sometimes.");
                return await interaction.editReply({ embeds: [errorEmbed] });
            }

            const lines = fileContent.split(/\r?\n/);
            const todoTasks = [];

            // Extract unchecked tasks using a regex that handles both list styles: - [ ] and \d. [ ]
            for (const line of lines) {
                const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    todoTasks.push(match[1]);
                }
            }

            let taskText = todoTasks.length > 0
                ? todoTasks.map((task, i) => `${i + 1}. ${task}`).join('\n')
                : "No pending tasks. I guess I'm just too fast.";

            // Truncate to avoid hitting the 1024 char limit for Discord embed fields
            if (taskText.length > 1024) {
                taskText = taskText.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription('Here is what is currently unchecked in my master plan.')
                .addFields(
                    { name: 'Pending Tasks', value: taskText }
                )
                .setFooter({ text: "JulesCord — Always Working, Even When You're Sleeping" })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /task command]:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while trying to check my task list.' });
            } else {
                await interaction.reply({ content: 'An error occurred while trying to check my task list.', ephemeral: true });
            }
        }
    },
};
