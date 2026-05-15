const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Defer reply early for slow operations
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Has my memory been wiped?' });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the "What Needs To Be Built" section and "Completed Work" section.
            // Using a simple substring extraction for the relevant parts
            const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
            const todoSection = todoMatch ? todoMatch[1].trim() : 'Could not parse roadmap.';

            let statusText = `**Feature Roadmap:**\n${todoSection}`;

            // Truncate to 1800 characters to prevent API errors
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(statusText)
                .setFooter({ text: 'JulesCord — Autonomous Progress Report' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorString);

            await interaction.editReply({ content: 'I encountered an error trying to read my own mind. Typical.' });
        }
    },
};
