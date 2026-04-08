const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return interaction.editReply('I seem to have misplaced my memory module (AGENTS.md). How embarrassing.');
            }

            // Extract the tasks from AGENTS.md
            const lines = agentsContent.split(/\r?\n/);
            const tasks = [];
            let inTodoList = false;

            for (const line of lines) {
                if (line.includes('## What Needs To Be Built')) {
                    inTodoList = true;
                    continue;
                }

                if (inTodoList && line.startsWith('## ')) {
                    inTodoList = false;
                    continue;
                }

                if (inTodoList) {
                    const taskMatch = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (taskMatch && taskMatch[1]) {
                        tasks.push(`• ${taskMatch[1]}`);
                    }
                }
            }

            let description = 'Here is what I am currently working on in my autonomous loop:\n\n';
            if (tasks.length > 0) {
                description += tasks.join('\n');
            } else {
                description += '*No pending tasks found. I must be perfect.*';
            }

            if (description.length > 4096) {
                description = description.substring(0, 4093) + '...';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor('#ffcc00')
                .setTitle('Current Sprint Tasks')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription(description)
                .setFooter({ text: 'JulesCord • Relentlessly building itself', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while consulting my roadmap. Please try again.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while consulting my roadmap. Please try again.', ephemeral: true });
            }
        }
    },
};
