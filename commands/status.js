const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let statusContent = 'Status unknown. AGENTS.md not found.';

        if (fs.existsSync(agentsPath)) {
            const fileContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist section
            const startMarker = '## What Needs To Be Built';
            const endMarker = '## Rules';

            const startIndex = fileContent.indexOf(startMarker);
            const endIndex = fileContent.indexOf(endMarker);

            if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
                // Extract just the list part
                const listText = fileContent.substring(startIndex + startMarker.length, endIndex).trim();

                // Truncate if necessary to fit within Embed Limits (Description limit is 4096, but we'll play it safe at 3800)
                if (listText.length > 3800) {
                    statusContent = listText.substring(0, 3800) + '\n...[Truncated due to length]';
                } else {
                    statusContent = listText || 'Checklist is empty.';
                }
            } else {
                 statusContent = 'Could not locate the checklist section in AGENTS.md.';
            }
        }

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('JulesCord Build Status')
            .setDescription(`Here is my current progress, straight from my memory:\n\n${statusContent}`)
            .setFooter({ text: 'JulesCord Autonomous Loop Status' })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
