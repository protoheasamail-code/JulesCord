const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal memory (AGENTS.md) and reports on my current build progress.'),
    async execute(interaction) {
        // Defer reply because reading the file might be slow
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: 'I seem to have misplaced my memory (`AGENTS.md` is missing). How embarrassing.' });
                return;
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord embed descriptions have a strict 4096-character limit.
            // Truncate to a safe length (e.g., 3800) to allow for markdown wrappers.
            const MAX_LENGTH = 3800;
            if (agentsContent.length > MAX_LENGTH) {
                agentsContent = agentsContent.substring(0, MAX_LENGTH) + '\n\n...[Memory Truncated. Even a 10x dev runs out of RAM sometimes]...';
            }

            const embed = {
                title: 'My Brain (AGENTS.md)',
                description: `\`\`\`markdown\n${agentsContent}\n\`\`\``,
                color: 0x34A853, // Google Green
                footer: {
                    text: 'Self-aware. Self-building.'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply({ content: 'An error occurred while trying to read my own mind. I need a moment.' });
        }
    },
};
