const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of the bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'AGENTS.md not found. Have I lost my memory?';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
                // Extract just the checklist section if possible, otherwise use the whole file
                const match = agentsContent.match(/## What Needs To Be Built \(in order\)[\s\S]*?(?=## Rules|## Completed Work|$)/);
                if (match) {
                    agentsContent = match[0];
                }
            }

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n[Truncated for length]';
            }

            const embed = new EmbedBuilder()
                .setColor('#2ecc71')
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is what I'm working on:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Jules is always building.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            const replyContent = 'I encountered an error trying to read my own mind (AGENTS.md).';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: replyContent });
            } else {
                await interaction.reply({ content: replyContent, ephemeral: true });
            }
        }
    },
};
