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
            const fileContent = await fs.readFile(agentsPath, 'utf8');

            const lines = fileContent.split(/\r?\n/);
            let tasks = [];
            let inTasksSection = false;

            for (const line of lines) {
                if (line.trim().startsWith('## What Needs To Be Built')) {
                    inTasksSection = true;
                    continue;
                }

                if (inTasksSection && line.trim().startsWith('##')) {
                    break;
                }

                if (inTasksSection) {
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (match) {
                        tasks.push(match[1]);
                    }
                }
            }

            const currentTask = tasks.length > 0 ? tasks[0] : 'I have finished all assigned tasks. Standing by for my next brilliant maneuver.';

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Build Task')
                .setDescription(currentTask)
                .setFooter({ text: 'Jules is always working... autonomously.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error.toString().split(process.env.DISCORD_TOKEN || 'MISSING_TOKEN').join('[REDACTED]'));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md).', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind (AGENTS.md).', ephemeral: true });
            }
        }
    },
};
