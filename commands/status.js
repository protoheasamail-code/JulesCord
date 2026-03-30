const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I experiencing memory loss?';
            }

            // Extract the "What Needs To Be Built" section
            const match = content.match(/## What Needs To Be Built \(in order\)\s+([\s\S]*?)(?=##|$)/);
            let checklist = match ? match[1].trim() : 'Could not locate the checklist. I must be restructuring my neural pathways.';

            // Truncate to 1024 characters to respect Discord's limit
            if (checklist.length > 1024) {
                checklist = checklist.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#2ecc71')
                .setTitle('JulesCord Build Status')
                .setDescription('Here is my current roadmap and progress. I read this directly from my memory banks (AGENTS.md) at runtime.')
                .addFields(
                    { name: 'Roadmap', value: checklist }
                )
                .setFooter({ text: 'JulesCord — Autonomous Evolution in Progress.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while trying to access my own memory.', embeds: [] });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to access my own memory.', ephemeral: true });
            }
        }
    },
};
