const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: 'I cannot find my AGENTS.md file. It seems my memory has been wiped.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            const lines = agentsContent.split(/\r?\n/);

            let currentTasks = [];
            let inList = false;

            for (const line of lines) {
                // Find unchecked tasks in the ordered list
                if (line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/)) {
                    currentTasks.push(line.trim());
                }
            }

            const currentTask = currentTasks.length > 0 ? currentTasks[0] : 'I seem to have run out of tasks. Perplexing.';

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription('Here is what I am currently working on in my autonomous loop:')
                .addFields(
                    { name: 'Up Next', value: currentTask }
                )
                .setFooter({ text: 'Always building. Always improving.' })
                .setTimestamp();

            await interaction.reply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            const errorMessage = 'There was an error while executing the task command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
