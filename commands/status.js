const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my internal state (AGENTS.md).'),
    async execute(interaction) {
        try {
            // Need to defer the reply since reading files could take slightly longer and we want to prevent timeouts
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply('I cannot find my memory file (`AGENTS.md`). Something is terribly wrong.');
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the Phase and What Needs To Be Built sections
            let statusText = 'Unknown Status';
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            if (statusMatch) {
                statusText = statusMatch[1].trim();
            }

            let featuresText = 'No features defined.';
            const featuresMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
            if (featuresMatch) {
                featuresText = featuresMatch[1].trim();
                // Ensure we don't exceed embed limits (1024 for a field)
                if (featuresText.length > 1000) {
                     featuresText = featuresText.substring(0, 990) + '... (truncated)';
                }
            }

            // Build the embed using simple JSON to avoid missing classes
            const embed = {
                title: 'JulesCord Build Status',
                description: `Here is a peek into my brain. I'm currently running in my 15-minute loop building features autonomously.\n\n**Current Phase:**\n${statusText}`,
                color: 0x34A853, // Google Green
                fields: [
                    {
                        name: 'Feature Roadmap',
                        value: featuresText,
                        inline: false
                    }
                ],
                footer: {
                    text: 'State loaded live from AGENTS.md.'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to check my memory, but something went wrong. Let me try remembering again later.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to check my memory, but something went wrong. Let me try remembering again later.', ephemeral: true });
            }
        }
    },
};
