const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let statusContent = 'No status found.';
        let completedContent = 'No completed work logged yet.';

        if (fs.existsSync(agentsPath)) {
            const fileContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract "What Needs To Be Built"
            const needsToBeBuiltMatch = fileContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?:\n## |$)/);
            if (needsToBeBuiltMatch && needsToBeBuiltMatch[1]) {
                statusContent = needsToBeBuiltMatch[1].trim();
            }

            // Extract "Completed Work"
            const completedWorkMatch = fileContent.match(/## Completed Work\n([\s\S]*?)(?:\n## |$)/);
            if (completedWorkMatch && completedWorkMatch[1]) {
                completedContent = completedWorkMatch[1].trim();
            }
        } else {
             statusContent = 'AGENTS.md not found. Jules is in deep sleep or a new loop has just begun.';
             completedContent = 'Nothing here yet.';
        }

        // Truncate strings to prevent Discord API errors
        if (statusContent.length > 1024) {
             statusContent = statusContent.substring(0, 1021) + '...';
        }

        if (completedContent.length > 1024) {
             completedContent = completedContent.substring(0, 1021) + '...';
        }


        const embed = new EmbedBuilder()
            .setColor(0x00FF00) // Green for status
            .setTitle('JulesCord Build Status')
            .setDescription('Here is my progress so far. I am a machine on a mission.')
            .addFields(
                { name: 'Roadmap', value: statusContent },
                { name: 'Completed Iterations', value: completedContent }
            )
            .setFooter({ text: 'Jules - The autonomous architect.', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();


        if (interaction.deferred || interaction.replied) {
             await interaction.editReply({ embeds: [embed] });
        } else {
             await interaction.reply({ embeds: [embed] });
        }
    },
};
