const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({ content: "I couldn't find my AGENTS.md file. Am I losing my memory? This is highly irregular." });
                return;
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');
            let contentToDisplay = agentsContent;

            // Discord embed description limit is 4096. Truncate safely.
            const MAX_LENGTH = 3800;
            if (contentToDisplay.length > MAX_LENGTH) {
                contentToDisplay = contentToDisplay.substring(0, MAX_LENGTH) + '\n...\n[Memory truncated due to verbosity]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Current Status & Build Progress',
                description: `Here is the current state of my autonomous operations, straight from my memory (AGENTS.md):\n\n\`\`\`markdown\n${contentToDisplay}\n\`\`\``,
                footer: {
                    text: 'Built and monitored autonomously by Jules'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered a glitch while fetching my memory banks. Even perfection has minor hiccups.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a glitch while fetching my memory banks. Even perfection has minor hiccups.', ephemeral: true });
            }
        }
    },
};
