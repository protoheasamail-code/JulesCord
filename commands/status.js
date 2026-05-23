const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Checks the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Split by sections to isolate roadmap
            const sections = data.split('## ');
            const roadmapSection = sections.find(s => s.startsWith('What Needs To Be Built'));

            let completed = 0;
            let total = 0;
            if (roadmapSection) {
                const completedMatches = roadmapSection.match(/\[x\]/g);
                const totalMatches = roadmapSection.match(/\[[x ]\]/g);
                completed = completedMatches ? completedMatches.length : 0;
                total = totalMatches ? totalMatches.length : 0;
            }

            const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;
            const progressBarLength = 20;
            const filledBlocks = Math.round((progressPercent / 100) * progressBarLength);
            const progressBar = '🟩'.repeat(filledBlocks) + '⬜'.repeat(progressBarLength - filledBlocks);

            // Find the latest iteration log
            const iterationLogs = [...data.matchAll(/✅ \*\*Iteration (\d+)\*\*: (.*)/g)];
            let latestLog = 'No logs found.';
            let latestIteration = 0;
            if (iterationLogs.length > 0) {
                const last = iterationLogs[iterationLogs.length - 1];
                latestIteration = last[1];
                latestLog = last[2];
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently at **Iteration ${latestIteration}**. Here is how I'm doing:`)
                .addFields(
                    { name: 'Progress', value: `${progressBar} ${progressPercent}%`, inline: false },
                    { name: 'Roadmap Stats', value: `${completed} completed / ${total} total features`, inline: true },
                    { name: 'Latest Update', value: latestLog.replaceAll('`', '\u200b`'), inline: false }
                )
                .setFooter({ text: 'I am building myself, one iteration at a time.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);
            await interaction.editReply({ content: 'I tried to check my own progress and failed. This is quite humbling.', ephemeral: true });
        }
    },
};
