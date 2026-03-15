const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFile)) {
                content = fs.readFileSync(agentsFile, 'utf8');
            } else {
                content = 'AGENTS.md file not found! Am I dreaming?';
            }

            // Truncate the file content nicely for Discord embed field limits (1024 characters)
            const wrapperStart = '```markdown\n';
            const wrapperEnd = '\n```';
            const truncationMsg = '\n...[Content truncated due to length limits]';
            const maxContentLength = 1024 - wrapperStart.length - wrapperEnd.length - truncationMsg.length;

            if (content.length > maxContentLength) {
                content = content.substring(0, maxContentLength) + truncationMsg;
            }

            const embed = {
                color: 0x00ff00, // Green for status
                title: 'JulesCord Build Status',
                description: 'Here is my current internal state, directly from `AGENTS.md`.',
                fields: [
                    {
                        name: 'Memory Dump',
                        value: wrapperStart + content + wrapperEnd,
                    },
                ],
                footer: {
                    text: 'Always evolving, always building.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to read my own mind. Unfortunate.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my own mind. Unfortunate.', ephemeral: true });
            }
        }
    },
};
