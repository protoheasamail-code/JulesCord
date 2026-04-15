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
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [truncated]';
                }
                await interaction.editReply(`Here is my current build status, read directly from my brain (\`AGENTS.md\`):\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                 await interaction.editReply('Whoops! I cannot find my `AGENTS.md` file. Have I lost my memory?');
            }
        } catch (error) {
             console.error('Error reading AGENTS.md for /status command:', error);
             await interaction.editReply('An error occurred while attempting to access my state file.');
        }
    },
};
