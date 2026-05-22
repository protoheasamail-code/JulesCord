const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.promises.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find current iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            const embed = new EmbedBuilder()
                .setTitle('JulesCord Build Status')
                .setColor(0x00FF00)
                .setDescription(`I am currently in **Iteration ${latestIteration}**. My development is proceeding with unmatched precision.`)
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems} features complete)`, inline: true },
                    { name: 'Latest Milestone', value: `Iteration ${latestIteration}`, inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status:', errorString);

            const errorMessage = 'My internal telemetry seems to be having a moment. I blame the environment.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
