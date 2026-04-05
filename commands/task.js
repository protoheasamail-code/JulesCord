const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently building from the feature roadmap.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsFilePath, 'utf8');

            const lines = agentsContent.split(/\r?\n/);
            let tasks = [];
            let inRoadmap = false;

            for (const line of lines) {
                if (line.includes('What Needs To Be Built')) {
                    inRoadmap = true;
                    continue;
                }
                if (inRoadmap && line.startsWith('##')) {
                    break;
                }

                if (inRoadmap) {
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (match && match[1]) {
                        tasks.push(`- ${match[1]}`);
                    }
                }
            }

            let taskDescription = 'I have completed my feature roadmap! What should I build next?';
            if (tasks.length > 0) {
                // Show up to the next 3 tasks
                const nextTasks = tasks.slice(0, 3).join('\n');
                taskDescription = `Here is what I am actively building right now from my autonomous feature loop:\n\n${nextTasks}\n\n*Check out my full roadmap in \`AGENTS.md\`.*`;
            }

            // Enforce Discord embed field length limit (1024)
            if (taskDescription.length > 1024) {
                taskDescription = taskDescription.substring(0, 1021) + '...';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('My Current Directives')
                .setDescription(taskDescription)
                .setFooter({ text: 'JulesCord Task Tracker', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I tried to read my own brain (`AGENTS.md`) but failed. Let me try again later.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to read my own brain (`AGENTS.md`) but failed. Let me try again later.', ephemeral: true });
            }
        }
    },
};
