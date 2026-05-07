const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '../AGENTS.md');
            let agentsMdContent = '';

            if (fs.existsSync(agentsMdPath)) {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                agentsMdContent = 'AGENTS.md file not found. I might be dreaming.';
            }

            const startIndex = agentsMdContent.indexOf('## What Needs To Be Built (in order)');
            let endIndex = agentsMdContent.indexOf('##', startIndex + 2);
            if (endIndex === -1) {
                endIndex = agentsMdContent.length;
            }

            let progressSection = agentsMdContent.substring(startIndex, endIndex).trim();

            if (progressSection.length > 1800) {
                progressSection = progressSection.substring(0, 1800) + '... [truncated]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Progress')
                .setDescription(`Here is my current feature roadmap and status:\n\n\`\`\`markdown\n${progressSection}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorString);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
