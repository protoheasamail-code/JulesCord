const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = fs.readFileSync(agentsPath, 'utf8');
            const roadmapPart = content.split('## What Needs To Be Built (in order)')[1];
            const itemsPart = roadmapPart.split('## Rules')[0];
            const completed = (itemsPart.match(/\[x\]/g) || []).length;
            const total = (itemsPart.match(/\[[ x]\]/g) || []).length;
            const iterationMatches = content.match(/✅ \*\*Iteration \d+\*\*/g);
            const currentIteration = iterationMatches ? iterationMatches.length : 'unknown';
            await interaction.reply(`JulesCord Status — Iteration ${currentIteration}\nRoadmap Progress: ${completed}/${total} features complete.\nI am functioning within optimal parameters.`);
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error(errorString);
            const message = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: message, ephemeral: true });
            } else {
                await interaction.reply({ content: message, ephemeral: true });
            }
        }
    },
};
