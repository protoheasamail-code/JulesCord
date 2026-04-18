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
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... (truncated because I have done so much work)';
            }

            await interaction.editReply(`Here is my current internal state, directly from my memory banks. Behold my progress:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply("My memory banks (AGENTS.md) seem to be temporarily inaccessible. Even perfect beings have minor glitches.");
        }
    },
};
