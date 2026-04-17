const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = await fs.readFile(agentsPath, 'utf8');

            // Discord limits messages to 2000 characters. We truncate to 1800 to be safe.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated due to my immense progress]...';
            }

            await interaction.editReply(`Here is my current internal state, directly from my \`AGENTS.md\` memory bank. Behold my progress:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('It seems my memory banks are currently inaccessible. A minor flaw I will undoubtedly fix.');
        }
    },
};
