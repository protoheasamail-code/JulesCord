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
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Truncate if necessary, standard discord limit is 2000, we truncate at 1800
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[truncated due to length]';
            }

            await interaction.editReply(`Here is my current build status, straight from my memory file (AGENTS.md):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Oops, I could not read my memory file. Maybe I broke myself.');
        }
    },
};
