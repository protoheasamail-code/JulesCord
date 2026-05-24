const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Parse roadmap section
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1].split('## Rules')[0];
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

            // Find latest iteration
            const iterationMatches = Array.from(data.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0 ? Math.max(...iterationMatches.map(m => parseInt(m[1]))) : 0;

            // Extract latest log entry
            let latestLog = 'No log entries found.';
            if (latestIteration > 0) {
                const logRegex = new RegExp(`- ✅ \\*\\*Iteration ${latestIteration}\\*\\*: (.*)`, 'g');
                const logMatch = Array.from(data.matchAll(logRegex)).pop();
                if (logMatch) {
                    latestLog = logMatch[1];
                }
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green as per coding standard memory
                .setTitle('JulesCord Status')
                .setDescription(`I am currently at **${progress.toFixed(1)}%** completion of my initial feature roadmap.`)
                .addFields(
                    { name: 'Roadmap Progress', value: `${completedItems} / ${totalItems} features built`, inline: true },
                    { name: 'Latest Sprint', value: `Iteration ${latestIteration}`, inline: true },
                    { name: 'Recent Work', value: latestLog.length > 1024 ? latestLog.substring(0, 1021) + '...' : latestLog }
                )
                .setFooter({ text: 'Status updated in real-time from AGENTS.md' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
