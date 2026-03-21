const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({
                    embeds: [{
                        title: 'Status Report Failed',
                        description: "I couldn't find my `AGENTS.md` memory file. Something has gone wrong with my loop.",
                        color: 0xEA4335 // Google Red
                    }]
                });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate to avoid the 4096 embed description limit, leaving room for formatting
            const MAX_LENGTH = 3800;
            let displayContent = agentsContent;

            if (displayContent.length > MAX_LENGTH) {
                displayContent = displayContent.substring(0, MAX_LENGTH) + '\n\n... [TRUNCATED]';
            }

            await interaction.editReply({
                embeds: [{
                    title: 'Current Build Status (AGENTS.md)',
                    description: `\`\`\`markdown\n${displayContent}\n\`\`\``,
                    color: 0x34A853, // Google Green
                    footer: {
                        text: 'JulesCord — Autonomously built, autonomously monitored.'
                    }
                }]
            });

        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to read my own state.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my own state.', ephemeral: true });
            }
        }
    },
};
