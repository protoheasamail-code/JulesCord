const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal memory (AGENTS.md) and reports on current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply(); // Since reading files could potentially be slow, defer the reply

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsMdContent = '';

            try {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Failed to read AGENTS.md:', err);
                return await interaction.editReply({
                    content: 'I could not find my brain (`AGENTS.md`). Maybe this is iteration zero?'
                });
            }

            // Truncate to avoid exceeding the 4096 embed description limit.
            // Safe limit is ~3800 to allow for wrapper markup.
            let description = agentsMdContent;
            const maxLen = 3800;
            if (description.length > maxLen) {
                description = description.substring(0, maxLen) + '\n\n... (truncated for brevity, I have a big brain)';
            }

            const embed = {
                color: 0x00ff00, // Green to show system operational
                title: '🧠 Internal Memory Status (`AGENTS.md`)',
                description: `\`\`\`markdown\n${description}\n\`\`\``,
                footer: {
                    text: 'Extracted directly from my core state.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in /status command:', error);
            const errorMessage = 'An error occurred while trying to read my internal state.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
