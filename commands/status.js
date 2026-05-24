const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const iterationMatch = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatch.length > 0 ? Math.max(...iterationMatch.map(m => parseInt(m[1]))) : 'Unknown';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription("I'm currently at Iteration **" + latestIteration + "**.\n\n**Progress:** " + percentage + "% (" + completedItems + "/" + totalItems + " items completed)\n\n```\n" + roadmapSection.trim().slice(0, 3500).replaceAll('`', '\\u200b`') + "\n```")
                .setFooter({ text: 'Self-monitoring initialized.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error('Error in /status:', errorString);
            const response = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) await interaction.followUp(response);
            else await interaction.reply(response);
        }
    },
};