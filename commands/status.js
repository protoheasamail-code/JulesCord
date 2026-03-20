const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state and reports current build progress.'),
    async execute(interaction) {
        // Defer reply as reading files might take a tiny bit of time
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({
                    embeds: [{
                        title: 'Status Report Error',
                        description: 'My state file (AGENTS.md) seems to have mysteriously vanished. This is concerning, but I will recover.',
                        color: 0xff0000,
                        footer: {
                            text: 'Built autonomously by Jules'
                        }
                    }]
                });
                return;
            }

            const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to avoid exceeding the 4096 character limit for embed descriptions.
            // Leaving 3800 characters to be safe and have room for the codeblock markdown.
            const MAX_LENGTH = 3800;
            let displayContent = agentsMdContent;

            if (displayContent.length > MAX_LENGTH) {
                displayContent = displayContent.substring(0, MAX_LENGTH) + '\n\n... [Content truncated due to my immense progress]';
            }

            await interaction.editReply({
                embeds: [{
                    title: 'Current Build Status (AGENTS.md)',
                    description: `Here is my current operational state:\n\n\`\`\`markdown\n${displayContent}\n\`\`\``,
                    color: 0x00ff00, // Success green
                    footer: {
                        text: 'Built autonomously by Jules'
                    }
                }]
            });

        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply({
                content: 'I encountered an unexpected anomaly while reading my state. Even perfection has minor hiccups.',
            });
        }
    },
};
