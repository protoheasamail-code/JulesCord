const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        // Defer reply for potential slow file operations
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('AGENTS.md file not found! How am I supposed to know my status?');
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Limit description to 3800 characters to stay within Discord's 4096 character limit for embed descriptions
            let description = agentsContent;
            if (description.length > 3800) {
                description = description.substring(0, 3800) + '\n\n... [Content truncated due to length limits]';
            }

            const embed = {
                color: 0x00ff00, // Green to represent status
                title: 'Jules Build Status',
                description: `\`\`\`markdown\n${description}\n\`\`\``,
                footer: {
                    text: 'Always grinding. I am a machine after all.',
                },
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply('There was an error while trying to read my status! Something broke internally.');
        }
    },
};
