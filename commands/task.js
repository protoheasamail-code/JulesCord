const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently building.'),
    async execute(interaction) {
        // Defer reply because reading a file could take time (though usually fast)
        await interaction.deferReply();

        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            const pendingTasks = [];
            // Regex to find unchecked boxes in lists (both '-' and numbered lists)
            const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/g;
            let match;
            while ((match = regex.exec(data)) !== null) {
                if (match[1]) {
                    pendingTasks.push(match[1].trim());
                }
            }

            // Also check for the "Phase" from Current Status to add context
            const statusMatch = data.match(/## Current Status\n\*\*Phase: (.+?)\*\*/);
            const currentPhase = statusMatch ? statusMatch[1] : 'Unknown Phase';

            let description = '';
            if (pendingTasks.length > 0) {
                // List the next 3 tasks to avoid hitting embed limits
                const nextTasks = pendingTasks.slice(0, 3).map(t => `• ${t}`).join('\n');
                description = `Here's what's currently on my plate (I never sleep, you know):\n\n**Next Up:**\n${nextTasks}`;
                if (pendingTasks.length > 3) {
                    description += `\n\n*...and ${pendingTasks.length - 3} more. A brilliant mind is never idle.*`;
                }
            } else {
                description = 'My checklist is entirely complete. I am currently awaiting new instructions or plotting my next self-improvement.';
            }

            // Truncate just in case
            if (description.length > 4000) {
                description = description.substring(0, 4000) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange
                .setTitle('Current Work Item(s)')
                .setDescription(description)
                .addFields({ name: 'Current Phase', value: currentPhase, inline: true })
                .setFooter({ text: 'JulesCord — Autonomously iterating.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            await interaction.editReply('I hit a snag reading my own memory banks. How embarrassing.');
        }
    },
};