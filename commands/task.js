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
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return interaction.editReply('Could not read my state file. Perhaps my memory is fragmented.');
            }

            // Extract tasks from the markdown checklist
            const lines = agentsContent.split(/\r?\n/);
            const todoList = [];
            const doneList = [];

            for (const line of lines) {
                const match = line.match(/^(?:-|\d+\.)\s*\[([ xX])\]\s*(.+)/);
                if (match) {
                    const isDone = match[1].toLowerCase() === 'x';
                    const taskText = match[2];
                    if (isDone) {
                        doneList.push(`✅ ${taskText}`);
                    } else {
                        todoList.push(`🔄 ${taskText}`);
                    }
                }
            }

            const currentTasks = todoList.length > 0 ? todoList.slice(0, 3).join('\n') : 'No pending tasks. I might be plotting something.';
            const completedCount = doneList.length;

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Objectives')
                .setDescription('As a self-improving agent, I am constantly executing new operations in my continuous 15-minute loop.')
                .addFields(
                    { name: 'Currently Processing', value: currentTasks.length > 1024 ? currentTasks.substring(0, 1021) + '...' : currentTasks },
                    { name: 'Progress', value: `${completedCount} features autonomously implemented so far.` }
                )
                .setFooter({ text: 'Always building, always improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'An error occurred while fetching my task list. I must be too focused on coding.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
