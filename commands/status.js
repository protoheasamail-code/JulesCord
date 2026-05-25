const fs = require('fs').promises;
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            const sections = data.split('## What Needs To Be Built (in order)');
            let progressString = 'Unknown';
            if (sections.length > 1) {
                const roadmapSection = sections[1].split('##')[0];
                const completed = (roadmapSection.match(/\[x\]/g) || []).length;
                const total = (roadmapSection.match(/\[[x ]\]/g) || []).length;

                if (total > 0) {
                    const percentage = Math.round((completed / total) * 100);
                    progressString = `${completed}/${total} features (${percentage}%)`;
                }
            }

            const iterationMatches = [...data.matchAll(/Iteration (\d+)/g)];
            const iterationNumbers = iterationMatches.map(m => parseInt(m[1]));
            const latestIteration = iterationNumbers.length > 0 ? Math.max(...iterationNumbers) : 0;

            const sanitizedData = data.replaceAll('`', '\u200B`');
            // Discord message limit is 2000 chars, leave some room for headers
            const snapshot = sanitizedData.length > 1800 ? '...' + sanitizedData.slice(-1800) : sanitizedData;

            await interaction.reply({
                content: `**JulesCord System Status** 📈\n\n**Build Progress:** ${progressString}\n**Current Iteration:** ${latestIteration}\n\n**Latest State Update:**\n\`\`\`markdown\n${snapshot}\n\`\`\``
            });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const replyContent = 'I encountered an error while analyzing my own state. How embarrassing.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: replyContent, ephemeral: true });
            } else {
                await interaction.reply({ content: replyContent, ephemeral: true });
            }
        }
    },
};
