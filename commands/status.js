const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Parse roadmap section
            const roadmapSection = data.split(/## What Needs To Be Built \(in order\)/i)[1] || '';
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/gi);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterations = [...data.matchAll(/Iteration (\d+)/g)];
            const latestIteration = iterations.length > 0 ? Math.max(...iterations.map(m => parseInt(m[1]))) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I'm making excellent progress. Here's how my self-construction is going:`)
                .addFields(
                    { name: 'Overall Progress', value: `${progress}% (${completedItems}/${totalItems} features)`, inline: true },
                    { name: 'Current Iteration', value: `Sprint ${latestIteration}`, inline: true },
                    { name: 'Status', value: 'Phase 2: Informational Commands', inline: true },
                )
                .setTimestamp()
                .setFooter({ text: 'Progress reports generated autonomously by Jules.' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status:', errorString);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
