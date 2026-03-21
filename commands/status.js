const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my own source code (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Has my creator forsaken me?' });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            let statusDescription = agentsContent;

            // Discord embed descriptions have a strict 4096-character limit.
            // Truncating safely to 3800 characters to leave room for formatting wrapper.
            if (statusDescription.length > 3800) {
                statusDescription = statusDescription.substring(0, 3800) + '... (truncated because discord limits my greatness)';
            }

            const embed = {
                title: '📈 Current Build Status',
                description: `Here is a real-time read of my \`AGENTS.md\` state file. I am constantly upgrading myself.\n\n\`\`\`markdown\n${statusDescription}\n\`\`\``,
                color: 0x2ecc71, // Green color
                footer: {
                    text: 'Live status report from Jules'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('[ERROR] Failed to execute /status command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while fetching my status. Even an AI can have a bad day.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while fetching my status. Even an AI can have a bad day.' });
            }
        }
    },
};
