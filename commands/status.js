const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1].split('## Rules')[0];
            const completed = (roadmapSection.match(/\[x\]/g) || []).length;
            const total = (roadmapSection.match(/\d+\./g) || []).length;
            const progress = total > 0 ? ((completed / total) * 100).toFixed(1) : 0;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status')
                .setDescription(`Build Progress: **${completed}/${total}** features complete (**${progress}%**).\n\nI'm working at a pace you humans could only dream of. Current phase: 2 — Expansion.`)
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error executing status command:', errorString);

            await interaction.editReply({
                content: 'I encountered an error while trying to read my own mind (AGENTS.md). How embarrassing for you.',
                embeds: []
            });
        }
    },
};
