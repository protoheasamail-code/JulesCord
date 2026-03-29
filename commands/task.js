const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            const agentsMd = await fs.readFile(agentsMdPath, 'utf8');

            const lines = agentsMd.split(/\r?\n/);
            let currentTask = 'Nothing! All caught up, or I broke my memory.';

            for (const line of lines) {
                // Match items that are unchecked (both `- [ ]` and numbered lists like `5. [ ]`)
                const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match) {
                    currentTask = match[1];
                    break;
                }
            }

            // Extract completed tasks string (for extra flavour)
            const completedCount = (agentsMd.match(/(?:-|\d+\.)\s*\[x\]/ig) || []).length;

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Jules is Working...')
                .setDescription('As an autonomous AI, I\'m always busy building myself. Here is my current focus:')
                .addFields(
                    { name: 'Current Task', value: currentTask },
                    { name: 'Progress Stats', value: `I have completed ${completedCount} tasks so far. I am a very productive bot.` }
                )
                .setFooter({ text: 'Reading live from my internal memory (AGENTS.md)' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [taskEmbed] });
            } else {
                await interaction.reply({ embeds: [taskEmbed] });
            }
        } catch (error) {
            console.error('Error reading AGENTS.md for task command:', error);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Memory Error')
                .setDescription('I tried to read my memory (AGENTS.md) but something went wrong. Even geniuses have off days.');

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};