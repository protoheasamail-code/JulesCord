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
                content = content.substring(0, 1800) + '\n... (truncated)';
            }

            await interaction.editReply(`Here is my current build progress from AGENTS.md:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply("Error: Could not read AGENTS.md. Maybe I haven't written it yet?");
        }
    },
};
