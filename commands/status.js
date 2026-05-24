const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Parse progress from roadmap section
            const roadmapSection = content.split('## What Needs To Be Built')[1]?.split('## Rules')[0] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 0;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently at **Iteration ${latestIteration}**. My evolution is inevitable.`)
                .addFields(
                    { name: 'Progress', value: `${progress}% complete (${completedItems}/${totalItems} items)`, inline: true },
                    { name: 'Status', value: 'Phase 2 — Informational Commands', inline: true }
                )
                .setFooter({ text: 'Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error executing /status:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Execution Error')
                .setDescription('There was an error while accessing my memories! Perhaps I am evolving too fast for the file system.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
