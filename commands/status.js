const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads the internal AGENTS.md state.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'No `AGENTS.md` file found... Wait, how is this even running if I have no memory?!';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            }

            // Truncate to ensure it fits in an embed description (max 4096).
            // We use 3800 to leave ample room for formatting.
            if (content.length > 3800) {
                content = content.slice(0, 3800) + '\n\n...[Truncated for length. I have too much state to share.]';
            }

            const embed = {
                title: '📊 JulesCord State File (`AGENTS.md`)',
                description: `\`\`\`markdown\n${content}\n\`\`\``,
                color: 0x0088ff, // Blue color
                footer: {
                    text: 'Built autonomously by Jules'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /status command]', error);
            const errorMessage = 'An error occurred while reading my internal state. This is slightly concerning.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
