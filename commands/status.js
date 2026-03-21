const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply(); // Potentially slow disk read

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply('I cannot find my memory file (`AGENTS.md`). Has someone tampered with my state?');
                return;
            }

            let agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Limit description length for Discord embed (max 4096, keeping it safe under 3800)
            const maxLength = 3800;
            if (agentsContent.length > maxLength) {
                agentsContent = agentsContent.substring(0, maxLength) + '\n...\n[Truncated for length. I have a lot going on.]';
            }

            const embed = {
                title: 'JulesCord Current Status',
                description: `Here is a raw glimpse into my mind (AGENTS.md):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``,
                color: 0x3498db, // Blue
                footer: {
                    text: 'Status checked by a very efficient AI.'
                }
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = 'An error occurred while fetching the status.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
