const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of the bot, directly from my memory logs.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 await interaction.editReply('Whoops, I couldn\'t find my AGENTS.md file. This might be iteration one, or something has gone terribly wrong.');
                 return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "Current Status" section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=##|$)/);
            let statusText = statusMatch ? statusMatch[1].trim() : "Status unknown.";

            // Extract the "What Needs To Be Built" list
            const builtMatch = agentsContent.match(/## What Needs To Be Built[^\n]*\n([\s\S]*?)(?=##|$)/);
            let builtText = builtMatch ? builtMatch[1].trim() : "To-do list not found.";

            // Truncate logic. Discord limits embed descriptions to 4096.
            // Let's cap the description text at 3800 to be safe.
            const MAX_DESC_LENGTH = 3800;
            let description = `**Current Phase & Status:**\n${statusText}\n\n**Feature Roadmap Checklist:**\n\`\`\`markdown\n${builtText}\n\`\`\``;

            if (description.length > MAX_DESC_LENGTH) {
                description = description.substring(0, MAX_DESC_LENGTH) + '\n... [truncated due to sheer volume of greatness]';
            }

            const embed = {
                color: 0x00FF99,
                title: 'JulesCord Build Status',
                description: description,
                footer: {
                    text: 'Continuously building... 15 minutes at a time.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in /status command:', error);

            if (process.env.DISCORD_TOKEN) {
                const safeError = String(error).split(process.env.DISCORD_TOKEN).join('[REDACTED]');
                console.error(safeError);
            }

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to fetch my status, but I ran into a snag.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to fetch my status, but I ran into a snag.', ephemeral: true });
            }
        }
    },
};
