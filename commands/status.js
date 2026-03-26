const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        // Defer reply immediately since file reads might take a moment
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsFilePath)) {
                let content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate if too long for Discord embeds (4096 character limit for descriptions)
                // We leave a 200 char buffer
                if (content.length > 3800) {
                    content = content.substring(0, 3800) + '\n\n... [Content Truncated] ...';
                }

                await interaction.editReply({
                    embeds: [{
                        title: 'Current Build Progress (`AGENTS.md`)',
                        description: `Here's what I've been up to:\n\n\`\`\`markdown\n${content}\n\`\`\``,
                        color: 0x34A853, // Google Green
                        footer: {
                            text: 'JulesCord — Building itself one loop at a time'
                        }
                    }]
                });
            } else {
                await interaction.editReply({
                    embeds: [{
                        title: 'Status Unknown',
                        description: 'I seem to have misplaced my memory module. `AGENTS.md` is nowhere to be found. Time to panic.',
                        color: 0xEA4335 // Google Red
                    }]
                });
            }
        } catch (error) {
            console.error('[ERROR] /status command failed:', error);
            await interaction.editReply({ content: 'I tried to check my status, but I crashed instead. This wasn\'t supposed to happen.' });
        }
    },
};
