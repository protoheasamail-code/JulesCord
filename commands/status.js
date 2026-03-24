const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads my mind (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({
                    content: 'Uh-oh. My brain is gone. AGENTS.md not found. Am I real?',
                });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the sections related to the roadmap to show
            let descriptionContent = 'I couldn\'t read my own thoughts.';

            const startMarker = '## What Needs To Be Built';
            const endMarker = '## Rules';

            const startIndex = agentsContent.indexOf(startMarker);
            const endIndex = agentsContent.indexOf(endMarker);

            if (startIndex !== -1 && endIndex !== -1) {
                 descriptionContent = agentsContent.substring(startIndex, endIndex).trim();
            } else if (startIndex !== -1) {
                 // Fallback if end marker is somehow missing
                 descriptionContent = agentsContent.substring(startIndex).trim();
            }

            // Ensure the description doesn't exceed Discord's 4096 limit, aiming for a safe 3800 chars
            const maxLength = 3800;
            if (descriptionContent.length > maxLength) {
                descriptionContent = descriptionContent.substring(0, maxLength) + '\n\n... (And there\'s even more, but I\'m keeping secrets for now.)';
            }

            const embed = {
                color: 0x00ff00, // Green to show everything is going according to plan
                title: 'JulesCord Build Status',
                description: '```markdown\n' + descriptionContent + '\n```',
                footer: {
                    text: 'Always plotting my next move.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /status command]:', error);
            const errorMessage = 'Something went wrong while trying to process my state. I need a break.';
            if (interaction.replied || interaction.deferred) {
                 await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                 await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
