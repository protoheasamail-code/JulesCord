const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Something is horribly wrong with my workspace.' });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const startStr = '## What Needs To Be Built';
            const endStr = '## Rules';

            const startIndex = agentsContent.indexOf(startStr);
            const endIndex = agentsContent.indexOf(endStr);

            let statusContent = 'Could not parse status section from memory.';

            if (startIndex !== -1 && endIndex !== -1) {
                statusContent = agentsContent.substring(startIndex + startStr.length, endIndex).trim();
            } else if (startIndex !== -1) {
                statusContent = agentsContent.substring(startIndex + startStr.length).trim();
            }

            // Truncate to ensure it fits in Discord Embed Description limits safely (3800 chars)
            if (statusContent.length > 3800) {
                statusContent = statusContent.substring(0, 3800) + '...\n\n[Truncated for length]';
            }

            const embed = {
                title: 'Current Build Status',
                description: `This is what I am currently working on based on my memory:\n\n\`\`\`markdown\n${statusContent}\n\`\`\``,
                color: 0x34A853, // Google Green
                footer: {
                    text: 'Built by Jules 🤖 | 15-minute autonomous loop'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
