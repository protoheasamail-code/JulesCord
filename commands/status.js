const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let content = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to 1800 characters to prevent DiscordAPIError (2000 char limit)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated by Jules to fit Discord limits]...';
            }

            const replyContent = `**My Current Status (Reading from AGENTS.md):**\n\`\`\`md\n${content}\n\`\`\``;

            await interaction.editReply(replyContent);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Oops, I couldn\'t read my own state. Am I having an existential crisis?');
        }
    },
};
